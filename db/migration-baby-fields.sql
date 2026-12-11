-- Run ONCE in the Neon SQL Editor. Adds baby-care fields to the existing children table.
-- Existing rows keep their data; the new columns are simply empty for them.
ALTER TABLE children
  ADD COLUMN IF NOT EXISTS gender             TEXT,
  ADD COLUMN IF NOT EXISTS allergies          TEXT,
  ADD COLUMN IF NOT EXISTS medical_notes      TEXT,
  ADD COLUMN IF NOT EXISTS doctor_name        TEXT,
  ADD COLUMN IF NOT EXISTS doctor_phone       TEXT,
  ADD COLUMN IF NOT EXISTS feeding_notes      TEXT,
  ADD COLUMN IF NOT EXISTS authorised_collector TEXT;
