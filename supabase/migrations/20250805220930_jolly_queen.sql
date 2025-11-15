/*
  # Create booking system tables

  1. New Tables
    - `patients`
      - `id` (uuid, primary key)
      - `first_name` (text, required)
      - `surname` (text, required)
      - `email` (text, unique, required)
      - `phone` (text, required)
      - `created_at` (timestamp)
    - `bookings`
      - `id` (uuid, primary key)
      - `patient_id` (uuid, foreign key to patients)
      - `consultation_type` (text, online/in-person)
      - `location` (text)
      - `date` (text)
      - `time` (text)
      - `disorder` (text)
      - `notes` (text)
      - `status` (text, default 'pending')
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for anonymous users to insert records
    - Add indexes for performance

  3. Constraints
    - Email uniqueness on patients table
    - Foreign key relationship between bookings and patients
    - Check constraint on consultation_type
*/

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  surname text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  consultation_type text NOT NULL CHECK (consultation_type IN ('online', 'in-person')),
  location text DEFAULT '',
  date text NOT NULL,
  time text NOT NULL,
  disorder text DEFAULT '',
  notes text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for anonymous users to create bookings
DROP POLICY IF EXISTS "Allow anonymous patient creation" ON patients;
CREATE POLICY "Allow anonymous patient creation"
  ON patients
  FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anonymous booking creation" ON bookings;
CREATE POLICY "Allow anonymous booking creation"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policies for reading bookings (for slot availability checking)
DROP POLICY IF EXISTS "Allow reading bookings for availability" ON bookings;
CREATE POLICY "Allow reading bookings for availability"
  ON bookings
  FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "Allow reading patients for bookings" ON patients;
CREATE POLICY "Allow reading patients for bookings"
  ON patients
  FOR SELECT
  TO anon
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_patients_email ON patients(email);
CREATE INDEX IF NOT EXISTS idx_bookings_patient_id ON bookings(patient_id);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);