-- Nachrichten nach 3 Tagen wirklich löschen (die App verspricht „3 Tage gespeichert“).
-- Einmal im Supabase-Dashboard unter SQL Editor ausführen.
-- ACHTUNG: Der letzte Befehl löscht sofort alle Nachrichten, die älter als 3 Tage sind.
-- Wer sie behalten will: vorher Table Editor → messages → Export als CSV.

create extension if not exists pg_cron;

-- jede Nacht um 03:17 (UTC); gleicher Name = ersetzt einen früheren Eintrag
select cron.schedule('russisch-ok-alte-nachrichten', '17 3 * * *',
  $$delete from public.messages where created_at < now() - interval '3 days'$$);

-- einmal sofort aufräumen
delete from public.messages where created_at < now() - interval '3 days';

-- Prüfen: select * from cron.job;  Abschalten: select cron.unschedule('russisch-ok-alte-nachrichten');
