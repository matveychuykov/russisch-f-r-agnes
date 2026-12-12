-- Chats, Teil 2 für „Russisch ok“: Ende-zu-Ende-Verschlüsselung, Online/„schreibt …“ (Realtime), Konto löschen, alte Nachrichten löschen.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen (nach tools/friends.sql). Darf mehrmals laufen.
-- Danach: Realtime → Settings → „Allow public access“ ausschalten (nur private Kanäle, siehe Regeln unten).

-- Schlüssel: der öffentliche Schlüssel (pub) liegt offen im Profil; der private nur verschlüsselt mit dem Passwort (wkey) –
-- die Datenbank sieht ihn nie im Klartext.
alter table public.profiles add column if not exists pub text check (pub is null or char_length(pub) <= 200);
alter table public.profiles add column if not exists wkey text check (wkey is null or char_length(wkey) <= 1000);
drop policy if exists "own profile keys" on public.profiles;
create policy "own profile keys" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
grant update (pub, wkey) on public.profiles to authenticated;

-- Freundesliste mit dem öffentlichen Schlüssel (nur von bestätigten Freunden)
drop function if exists public.my_friends();
create function public.my_friends() returns table (id uuid, name text, status text, mine boolean, pub text)
language sql stable security definer set search_path = '' as $$
  select p.id, case when f.status = 'pending' and f.actor = auth.uid() then '' else p.name end, f.status, f.actor = auth.uid(),
    case when f.status = 'accepted' then p.pub end
  from public.friends f join public.profiles p on p.id = case when f.a = auth.uid() then f.b else f.a end
  where (f.a = auth.uid() or f.b = auth.uid()) and (f.status <> 'blocked' or f.actor = auth.uid());
$$;
revoke all on function public.my_friends() from public, anon;
grant execute on function public.my_friends() to authenticated;

-- verschlüsselte Nachrichten: c = Geheimtext, iv = Zufallswert; body/de bleiben nur für alte Klartext-Nachrichten
alter table public.messages add column if not exists c text check (c is null or char_length(c) <= 8000);
alter table public.messages add column if not exists iv text check (iv is null or char_length(iv) <= 40);
alter table public.messages alter column body drop not null;
alter table public.messages drop constraint if exists messages_has_text;
alter table public.messages add constraint messages_has_text check ((c is not null and iv is not null and body is null and de is null) or (c is null and body is not null));
revoke insert on public.messages from authenticated;
grant insert (to_id, c, iv) on public.messages to authenticated; -- ab jetzt nur noch verschlüsselt

-- Realtime: Kanal „c:<id>:<id>“ (kleinere id zuerst) nur für die beiden, und nur solange sie befreundet sind
create or replace function public.can_chat(t text) returns boolean language sql stable security definer set search_path = '' as $$
  select t ~ '^c:[0-9a-f-]{36}:[0-9a-f-]{36}$'
    and split_part(t, ':', 2) collate "C" < split_part(t, ':', 3) collate "C"
    and auth.uid()::text in (split_part(t, ':', 2), split_part(t, ':', 3))
    and public.are_friends(split_part(t, ':', 2)::uuid, split_part(t, ':', 3)::uuid);
$$;
revoke all on function public.can_chat(text) from public, anon;
grant execute on function public.can_chat(text) to authenticated;
drop policy if exists "friends read" on realtime.messages;
drop policy if exists "friends write" on realtime.messages;
create policy "friends read" on realtime.messages for select to authenticated using (public.can_chat(realtime.topic()));
create policy "friends write" on realtime.messages for insert to authenticated with check (public.can_chat(realtime.topic()));

-- Konto endgültig löschen: Fortschritt, Profil, Freundschaften und Nachrichten verschwinden mit (on delete cascade)
create or replace function public.delete_me() returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'nicht angemeldet'; end if;
  if to_regclass('public.progress') is not null then execute 'delete from public.progress where user_id = $1' using me; end if;
  delete from auth.users where id = me;
end $$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;

notify pgrst, 'reload schema';

-- alte Nachrichten löscht der Server selbst, stündlich (nicht erst, wenn jemand die Seite öffnet)
create extension if not exists pg_cron;
select cron.schedule('alte-nachrichten', '17 * * * *', $$
  delete from public.messages where created_at < now() - interval '3 days';
  delete from public.friend_tries where at < now() - interval '1 hour';
$$);
