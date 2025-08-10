-- Remove the restrictive RLS policy for viewing applications
DROP POLICY IF EXISTS "Only admins can view applications" ON public.applications;

-- Create a new policy that allows anyone to view applications
CREATE POLICY "Anyone can view applications" 
ON public.applications 
FOR SELECT 
USING (true);

-- Also update sponsors table to be viewable by anyone
DROP POLICY IF EXISTS "Only admins can view sponsors" ON public.sponsors;

CREATE POLICY "Anyone can view sponsors" 
ON public.sponsors 
FOR SELECT 
USING (true);