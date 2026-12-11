-- Creche records app: four tables and one view, kept deliberately small.
-- Run this once in the Neon SQL Editor.

-- Who can log in. Two roles only: 'admin' (headmaster) and 'teacher'.
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  username      TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('admin', 'teacher'))
);

-- One row per child. Parent and emergency contact live on the child's row,
-- so there is no separate parents table to manage.
CREATE TABLE children (
  id              SERIAL PRIMARY KEY,
  full_name       TEXT NOT NULL,
  date_of_birth   DATE,
  gender          TEXT,
  allergies       TEXT,
  medical_notes   TEXT,
  feeding_notes   TEXT,
  doctor_name     TEXT,
  doctor_phone    TEXT,
  authorised_collector TEXT,
  parent_name     TEXT NOT NULL,
  parent_phone    TEXT NOT NULL,
  emergency_name  TEXT,
  emergency_phone TEXT,
  monthly_fee     NUMERIC(10,2) NOT NULL DEFAULT 0,
  enrolled_on     DATE NOT NULL DEFAULT CURRENT_DATE
);

-- INCOME: every fee payment received, linked to a child.
CREATE TABLE payments (
  id       SERIAL PRIMARY KEY,
  child_id INTEGER NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  amount   NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  paid_on  DATE NOT NULL DEFAULT CURRENT_DATE,
  note     TEXT
);

-- EXPENSES: every amount the creche spends (food, rent, salaries, supplies...).
CREATE TABLE expenses (
  id          SERIAL PRIMARY KEY,
  description TEXT NOT NULL,
  category    TEXT NOT NULL,
  amount      NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  spent_on    DATE NOT NULL DEFAULT CURRENT_DATE
);

-- OUTSTANDING FEES, worked out on the fly (nothing extra to store or keep in sync):
--   months owed  = months from the enrolment month up to this month, inclusive
--   total owed   = months owed x monthly fee
--   outstanding  = total owed - everything the child's parent has paid
CREATE VIEW child_balances AS
SELECT
  t.*,
  t.total_owed - t.total_paid AS outstanding
FROM (
  SELECT
    c.id,
    c.full_name,
    c.monthly_fee,
    ((EXTRACT(YEAR  FROM CURRENT_DATE) - EXTRACT(YEAR  FROM c.enrolled_on)) * 12
     + (EXTRACT(MONTH FROM CURRENT_DATE) - EXTRACT(MONTH FROM c.enrolled_on)) + 1)
     * c.monthly_fee                          AS total_owed,
    COALESCE(SUM(p.amount), 0)                AS total_paid
  FROM children c
  LEFT JOIN payments p ON p.child_id = c.id
  GROUP BY c.id
) t;
