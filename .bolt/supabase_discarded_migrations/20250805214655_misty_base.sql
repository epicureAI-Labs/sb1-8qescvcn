/*
  # Enable Anonymous Booking Creation

  1. Security Changes
    - Drop all existing INSERT policies that might be blocking anonymous users
    - Create new policies that explicitly allow anonymous (anon) role to insert
    - Maintain existing SELECT policies for authenticated users

  2. Policy Updates
    - Allow anonymous users to create patient records
    - Allow anonymous users to create bookings
    - Keep data access restricted to authenticated users for their own data
*/

-- Drop existing INSERT policies if they exist (using IF EXISTS to avoid errors)
DROP POLICY IF EXISTS "Allow anonymous patient creation" ON patients;
DROP POLICY IF EXISTS "Users can insert their own patient data" ON patients;
DROP POLICY IF EXISTS "Allow anonymous booking creation" ON bookings;
DROP POLICY IF EXISTS "Users can insert their own bookings" ON bookings;

-- Create new policies for anonymous INSERT operations
CREATE POLICY "Enable anonymous patient insert"
  ON patients
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Enable anonymous booking insert"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Ensure authenticated users can still insert their own data
CREATE POLICY "Enable authenticated patient insert"
  ON patients
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = id::text);

CREATE POLICY "Enable authenticated booking insert"
  ON bookings
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = patient_id::text);