-- Name eines Kontakts für die Nachrichten von „Russisch ok“: gibt zu einer E-Mail den Namen aus dem Profil des Kontos zurück.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen. Nur angemeldete Konten dürfen fragen, und sie bekommen nur den Namen (keine E-Mail-Liste, keine anderen Daten).
create or replace function public.display_name(e text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select nullif(trim(raw_user_meta_data ->> 'name'), '')
  from auth.users
  where lower(email) = lower(trim(e))
  limit 1;
$$;
revoke all on function public.display_name(text) from public, anon;
grant execute on function public.display_name(text) to authenticated;
notify pgrst, 'reload schema';
