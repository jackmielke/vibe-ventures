-- Drop the restrictive admin-only policy for sponsors
DROP POLICY IF EXISTS "Only admins can view sponsors" ON public.sponsors;

-- Create a new policy allowing anyone to view sponsors (same as applications)
CREATE POLICY "Anyone can view sponsors" 
ON public.sponsors 
FOR SELECT 
USING (true);