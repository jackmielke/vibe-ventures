-- Allow anyone to update applications table for confirmations
-- This is needed because the applications table currently only allows INSERT and SELECT
-- but not UPDATE, which is required for the confirmation process

-- Enable RLS if not already enabled
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow updates for confirmation
CREATE POLICY "Anyone can update applications for confirmation" 
ON public.applications 
FOR UPDATE 
USING (true);