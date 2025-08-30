-- Drop the existing restrictive policy for viewing applications
DROP POLICY IF EXISTS "Only admins can view applications" ON public.applications;

-- Create a new policy that allows anyone to view applications
CREATE POLICY "Anyone can view applications" 
ON public.applications 
FOR SELECT 
USING (true);