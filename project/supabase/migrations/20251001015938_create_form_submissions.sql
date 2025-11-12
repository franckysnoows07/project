/*
  # Form Submissions System
  
  1. New Tables
    - `form_submissions`
      - `id` (uuid, primary key)
      - `form_type` (text) - Type de formulaire (contact, quote, packs, support, login)
      - `data` (jsonb) - Données du formulaire
      - `email` (text) - Email du soumetteur
      - `status` (text) - Statut (pending, processed, failed)
      - `ip_address` (text) - IP pour rate limiting
      - `user_agent` (text) - User agent
      - `language` (text) - Langue (fr/en)
      - `email_sent` (boolean) - Email envoyé
      - `auto_reply_sent` (boolean) - Accusé envoyé
      - `created_at` (timestamptz)
      - `processed_at` (timestamptz)
  
  2. Security
    - Enable RLS on `form_submissions` table
    - Add policy for service role only (admin access)
    
  3. Indexes
    - Index on email for lookups
    - Index on form_type for filtering
    - Index on created_at for rate limiting
    - Index on ip_address for rate limiting
*/

-- Create form submissions table
CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_type text NOT NULL CHECK (form_type IN ('contact', 'quote', 'packs', 'support', 'login')),
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  email text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processed', 'failed')),
  ip_address text,
  user_agent text,
  language text DEFAULT 'fr' CHECK (language IN ('fr', 'en')),
  email_sent boolean DEFAULT false,
  auto_reply_sent boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_form_submissions_email ON form_submissions(email);
CREATE INDEX IF NOT EXISTS idx_form_submissions_form_type ON form_submissions(form_type);
CREATE INDEX IF NOT EXISTS idx_form_submissions_created_at ON form_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_submissions_ip_address ON form_submissions(ip_address, created_at);
CREATE INDEX IF NOT EXISTS idx_form_submissions_status ON form_submissions(status);

-- Enable RLS
ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

-- Service role can do everything (for Edge Functions)
CREATE POLICY "Service role has full access"
  ON form_submissions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Authenticated users can only view their own submissions
CREATE POLICY "Users can view own submissions"
  ON form_submissions
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = (data->>'user_id'));

-- Create function to check rate limit
CREATE OR REPLACE FUNCTION check_rate_limit(
  p_ip_address text,
  p_form_type text,
  p_time_window interval DEFAULT '5 minutes'::interval,
  p_max_requests int DEFAULT 10
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_count int;
BEGIN
  SELECT COUNT(*)
  INTO v_count
  FROM form_submissions
  WHERE ip_address = p_ip_address
    AND form_type = p_form_type
    AND created_at > (now() - p_time_window);
  
  RETURN v_count < p_max_requests;
END;
$$;

-- Create function to cleanup old submissions (older than 90 days)
CREATE OR REPLACE FUNCTION cleanup_old_submissions()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  DELETE FROM form_submissions
  WHERE created_at < (now() - interval '90 days');
END;
$$;

COMMENT ON TABLE form_submissions IS 'Stores all form submissions from the website';
COMMENT ON COLUMN form_submissions.form_type IS 'Type of form: contact, quote, packs, support, login';
COMMENT ON COLUMN form_submissions.data IS 'JSON data containing all form fields';
COMMENT ON COLUMN form_submissions.email IS 'Email of the person submitting the form';
COMMENT ON COLUMN form_submissions.status IS 'Processing status: pending, processed, failed';
COMMENT ON COLUMN form_submissions.ip_address IS 'IP address for rate limiting';
COMMENT ON COLUMN form_submissions.email_sent IS 'Whether notification email was sent to hello@luxiway.com';
COMMENT ON COLUMN form_submissions.auto_reply_sent IS 'Whether auto-reply was sent to submitter';
