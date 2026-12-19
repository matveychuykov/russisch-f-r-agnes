-- Lernfortschritt pro Konto (index.html: pull/push). Diese Datei beschreibt die Tabelle so,
-- wie die App sie braucht, und sichert sie ab: jeder sieht und ändert nur seine eigene Zeile.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen. Löscht keine Daten.

create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "progress own select" on public.progress;
drop policy if exists "progress own insert" on public.progress;
drop policy if exists "progress own update" on public.progress;
create policy "progress own select" on public.progress for select to authenticated using (user_id::text = auth.uid()::text);
create policy "progress own insert" on public.progress for insert to authenticated with check (user_id::text = auth.uid()::text);
create policy "progress own update" on public.progress for update to authenticated using (user_id::text = auth.uid()::text) with check (user_id::text = auth.uid()::text);

revoke all on public.progress from anon;
grant select, insert, update on public.progress to authenticated;

-- Prüfen: hier dürfen nur die drei Policies oben stehen. Steht noch eine andere da
-- (z. B. „using (true)“), kann jeder fremden Fortschritt lesen – dann diese löschen.
select policyname, cmd, qual, with_check from pg_policies where tablename = 'progress';
