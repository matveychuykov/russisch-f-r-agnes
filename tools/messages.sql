-- Nachrichten zwischen Konten für „Russisch ok“. Einmal im Supabase-Dashboard unter SQL Editor ausführen.
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  from_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  from_name text,
  to_email text not null,
  body text not null check (char_length(body) between 1 and 1000),
  de text check (de is null or char_length(de) <= 1000),
  read_at timestamptz
);
create index if not exists messages_to_email on public.messages (lower(to_email), created_at desc);
alter table public.messages enable row level security;

-- schreiben: nur unter dem eigenen Konto
drop policy if exists "send own" on public.messages;
create policy "send own" on public.messages for insert to authenticated
  with check (from_id = auth.uid());
-- lesen: nur der Empfänger (per E-Mail des Kontos) und der Absender
drop policy if exists "read mine" on public.messages;
create policy "read mine" on public.messages for select to authenticated
  using (lower(to_email) = lower(auth.jwt() ->> 'email') or from_id = auth.uid());
-- als gelesen markieren: nur der Empfänger, und nur die Spalte read_at (siehe grant unten)
drop policy if exists "mark read" on public.messages;
create policy "mark read" on public.messages for update to authenticated
  using (lower(to_email) = lower(auth.jwt() ->> 'email'))
  with check (lower(to_email) = lower(auth.jwt() ->> 'email'));

grant select, insert on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;
notify pgrst, 'reload schema';
