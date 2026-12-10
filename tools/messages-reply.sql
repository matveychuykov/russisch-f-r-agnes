-- „Antworten“ für die Nachrichten von „Russisch ok“: speichert die E-Mail des Absenders mit, damit man direkt zurückschreiben kann.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen (nach messages.sql).
alter table public.messages add column if not exists from_email text;
-- schreiben: nur unter dem eigenen Konto, und die Absender-E-Mail muss die eigene sein
drop policy if exists "send own" on public.messages;
create policy "send own" on public.messages for insert to authenticated
  with check (from_id = auth.uid() and (from_email is null or lower(from_email) = lower(auth.jwt() ->> 'email')));
notify pgrst, 'reload schema';
