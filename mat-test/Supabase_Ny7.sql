-- Kör EN GÅNG i Supabase SQL Editor innan indexNy7.html publiceras.
-- Behåller alla befintliga inköpslistor och inställningar.
alter table public.list_settings
  add column if not exists recipes jsonb,
  add column if not exists weekly_plan jsonb;

-- NULL betyder ännu inte migrerad. Ny7 migrerar befintliga lokala
-- recept/veckomeny vid första inloggningen på en gemensam lista.
-- Befintliga RLS-regler för list_settings används oförändrade.
