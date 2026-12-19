-- Tageslimit für die KI (ki/worker.js fragt bei jeder Anfrage hier nach).
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen. Löscht nichts.
create table if not exists public.ki_use (
  user_id uuid not null references auth.users on delete cascade,
  day date not null default current_date,
  n int not null default 0,
  primary key (user_id, day)
);
alter table public.ki_use enable row level security; -- keine Policy: nur die Funktion unten schreibt hinein

-- zählt die Anfrage des angemeldeten Nutzers für heute und gibt die neue Zahl zurück
create or replace function public.ki_hit() returns int
language sql security definer set search_path = public as $$
  insert into ki_use (user_id, n) values (auth.uid(), 1)
  on conflict (user_id, day) do update set n = ki_use.n + 1
  returning n;
$$;
revoke all on function public.ki_hit() from public, anon;
grant execute on function public.ki_hit() to authenticated;

-- alte Zähler wegräumen (optional, mit pg_cron aus messages-cleanup.sql):
-- select cron.schedule('russisch-ok-ki-use', '27 3 * * *', $$delete from public.ki_use where day < current_date - 7$$);
