-- Freundescodes für „Russisch ok“: Chats nur noch zwischen bestätigten Freunden, ohne E-Mail-Adressen.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen (nach messages.sql, messages-reply.sql, messages-chat.sql).
-- Danach: Authentication → Sign In / Providers → Email → „Confirm email“ einschalten.

-- Profil: 6-stelliger Code (ohne 0/O/1/I) und der Name aus dem Konto. Jeder sieht direkt nur sein eigenes Profil.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  name text not null default '' check (char_length(name) <= 40)
);
alter table public.profiles enable row level security;
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select to authenticated using (id = auth.uid());
grant select on public.profiles to authenticated;

-- Freundschaft: eine Zeile pro Paar (a < b); actor = wer gefragt bzw. wer blockiert hat. Kein direkter Zugriff, nur über die Funktionen unten.
create table if not exists public.friends (
  a uuid not null references auth.users(id) on delete cascade,
  b uuid not null references auth.users(id) on delete cascade,
  status text not null check (status in ('pending', 'accepted', 'blocked')),
  actor uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a < b)
);
alter table public.friends enable row level security;

-- Versuche, einen Code einzugeben (gegen Durchprobieren: höchstens 5 pro Minute)
create table if not exists public.friend_tries (
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists friend_tries_user on public.friend_tries (user_id, at);
alter table public.friend_tries enable row level security;

create or replace function public.new_code() returns text language plpgsql volatile set search_path = '' as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea; c text;
begin
  loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex'); -- bytes 0–5 of a v4 uuid are random; 256 % 32 = 0, so no bias
    c := '';
    for i in 0..5 loop c := c || substr(abc, 1 + get_byte(b, i) % 32, 1); end loop;
    exit when not exists (select 1 from public.profiles where code = c);
  end loop;
  return c;
end $$;

-- das Support-Konto ist bei allen von Anfang an Freund
create or replace function public.support_friend(u uuid) returns void language plpgsql security definer set search_path = '' as $$
declare s uuid := (select id from auth.users where lower(email) = 'chuma.gang2005@gmail.com');
begin
  if s is not null and s <> u then
    insert into public.friends values (least(s, u), greatest(s, u), 'accepted', s, now()) on conflict do nothing;
  end if;
end $$;

-- neues Konto → Profil mit Code; Name geändert → Profil mitziehen
create or replace function public.on_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.profiles (id, code, name) values (new.id, public.new_code(), left(coalesce(trim(new.raw_user_meta_data ->> 'name'), ''), 40));
    perform public.support_friend(new.id);
  else
    update public.profiles set name = left(coalesce(trim(new.raw_user_meta_data ->> 'name'), ''), 40) where id = new.id;
  end if;
  return new;
end $$;
drop trigger if exists on_user on auth.users;
create trigger on_user after insert or update of raw_user_meta_data on auth.users for each row execute function public.on_user();

-- bestehende Konten bekommen jetzt ihren Code
do $$ declare u record; begin
  for u in select id, raw_user_meta_data from auth.users where id not in (select id from public.profiles) loop
    insert into public.profiles (id, code, name) values (u.id, public.new_code(), left(coalesce(trim(u.raw_user_meta_data ->> 'name'), ''), 40));
    perform public.support_friend(u.id);
  end loop;
end $$;

create or replace function public.are_friends(x uuid, y uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.friends where a = least(x, y) and b = greatest(x, y) and status = 'accepted');
$$;

-- Anfrage per Code. Antwortet immer gleich, egal ob es den Code gibt (man kann so nicht herausfinden, wer angemeldet ist).
-- Haben beide einander gefragt, sind sie sofort Freunde.
create or replace function public.friend_request(c text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); o uuid; r public.friends;
begin
  if me is null then raise exception 'nicht angemeldet'; end if;
  delete from public.friend_tries where at < now() - interval '1 hour';
  if (select count(*) from public.friend_tries where user_id = me and at > now() - interval '1 minute') >= 5 then
    raise exception 'zu viele Versuche';
  end if;
  insert into public.friend_tries (user_id) values (me);
  select id into o from public.profiles where code = upper(regexp_replace(c, '[^A-Za-z0-9]', '', 'g'));
  if o is null or o = me then return; end if;
  select * into r from public.friends where a = least(me, o) and b = greatest(me, o);
  if not found then
    insert into public.friends values (least(me, o), greatest(me, o), 'pending', me, now());
  elsif r.status = 'pending' and r.actor <> me then
    update public.friends set status = 'accepted' where a = r.a and b = r.b;
  end if; -- schon Freunde oder blockiert: nichts tun, nichts verraten
end $$;

-- Anfrage annehmen (nur die gefragte Person)
create or replace function public.friend_accept(o uuid) returns void language sql security definer set search_path = '' as $$
  update public.friends set status = 'accepted'
  where a = least(auth.uid(), o) and b = greatest(auth.uid(), o) and status = 'pending' and actor <> auth.uid();
$$;

-- ablehnen, zurückziehen, entfreunden oder die eigene Blockierung aufheben – eine fremde Blockierung bleibt
create or replace function public.friend_remove(o uuid) returns void language sql security definer set search_path = '' as $$
  delete from public.friends
  where a = least(auth.uid(), o) and b = greatest(auth.uid(), o) and (status <> 'blocked' or actor = auth.uid());
$$;

-- blockieren: keine Nachrichten mehr in beide Richtungen, der/die andere sieht einen nicht mehr
create or replace function public.friend_block(o uuid) returns void language sql security definer set search_path = '' as $$
  insert into public.friends values (least(auth.uid(), o), greatest(auth.uid(), o), 'blocked', auth.uid(), now())
  on conflict (a, b) do update set status = 'blocked', actor = auth.uid() where public.friends.status <> 'blocked';
$$;

-- meine Freunde und Anfragen. Wer nur gefragt wurde, bleibt namenlos, bis er/sie annimmt; wer mich blockiert, taucht nicht auf.
create or replace function public.my_friends() returns table (id uuid, name text, status text, mine boolean)
language sql stable security definer set search_path = '' as $$
  select p.id, case when f.status = 'pending' and f.actor = auth.uid() then '' else p.name end, f.status, f.actor = auth.uid()
  from public.friends f join public.profiles p on p.id = case when f.a = auth.uid() then f.b else f.a end
  where (f.a = auth.uid() or f.b = auth.uid()) and (f.status <> 'blocked' or f.actor = auth.uid());
$$;

revoke all on function public.new_code(), public.support_friend(uuid), public.on_user() from public, anon, authenticated;
revoke all on function public.are_friends(uuid, uuid) from public, anon;
grant execute on function public.are_friends(uuid, uuid) to authenticated; -- the policy on messages runs as the sender
revoke all on function public.friend_request(text), public.friend_accept(uuid), public.friend_remove(uuid), public.friend_block(uuid), public.my_friends() from public, anon;
grant execute on function public.friend_request(text), public.friend_accept(uuid), public.friend_remove(uuid), public.friend_block(uuid), public.my_friends() to authenticated;

-- Nachrichten: an ein Konto (to_id) statt an eine E-Mail; nur an Freunde; der Name kommt aus dem Profil, nicht vom Absender
alter table public.messages add column if not exists to_id uuid references auth.users(id) on delete cascade;
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'messages' and column_name = 'to_email') then
    update public.messages m set to_id = u.id from auth.users u where m.to_id is null and lower(u.email) = lower(m.to_email);
  end if;
end $$;
delete from public.messages where to_id is null; -- an Adressen ohne Konto: weg, sonst bekäme sie, wer sich später damit anmeldet
alter table public.messages alter column to_id set not null;
drop policy if exists "send own" on public.messages;
drop policy if exists "read mine" on public.messages;
drop policy if exists "mark read" on public.messages;
drop policy if exists "delete old" on public.messages;
drop policy if exists "send to friends" on public.messages;
alter table public.messages drop column if exists to_email, drop column if exists from_email, drop column if exists from_name;
create index if not exists messages_to on public.messages (to_id, created_at desc);
create policy "send to friends" on public.messages for insert to authenticated
  with check (from_id = auth.uid() and public.are_friends(from_id, to_id));
create policy "read mine" on public.messages for select to authenticated
  using (to_id = auth.uid() or from_id = auth.uid());
create policy "mark read" on public.messages for update to authenticated
  using (to_id = auth.uid()) with check (to_id = auth.uid());
create policy "delete old" on public.messages for delete to authenticated
  using ((from_id = auth.uid() or to_id = auth.uid()) and created_at < now() - interval '3 days');
revoke insert, update on public.messages from authenticated;
grant insert (to_id, body, de) on public.messages to authenticated; -- from_id kommt aus auth.uid(), read_at setzt nur der Empfänger
grant update (read_at) on public.messages to authenticated;
grant select, delete on public.messages to authenticated;

-- die alte Namenssuche per E-Mail verriet, wer ein Konto hat
drop function if exists public.display_name(text);
notify pgrst, 'reload schema';
