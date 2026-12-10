-- Chats für „Russisch ok“: Nachrichten werden nach 3 Tagen gelöscht.
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen (nach messages.sql und messages-reply.sql).
-- löschen: Absender oder Empfänger dürfen Nachrichten löschen, die älter als 3 Tage sind (macht die Seite beim Öffnen)
drop policy if exists "delete old" on public.messages;
create policy "delete old" on public.messages for delete to authenticated
  using ((from_id = auth.uid() or lower(to_email) = lower(auth.jwt() ->> 'email')) and created_at < now() - interval '3 days');
grant delete on public.messages to authenticated;
create index if not exists messages_from on public.messages (from_id, created_at desc);
notify pgrst, 'reload schema';
