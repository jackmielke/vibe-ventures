-- Fix critical RLS policies to restrict access to admins only

-- Applications table: Remove public access, add admin-only access
DROP POLICY IF EXISTS "Anyone can view applications" ON public.applications;
DROP POLICY IF EXISTS "Anyone can submit applications" ON public.applications;

CREATE POLICY "Only admins can view applications" 
ON public.applications 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can submit applications" 
ON public.applications 
FOR INSERT 
WITH CHECK (true);

-- Sponsors table: Remove public access, add admin-only access  
DROP POLICY IF EXISTS "Anyone can view sponsors" ON public.sponsors;
DROP POLICY IF EXISTS "Anyone can submit sponsor applications" ON public.sponsors;

CREATE POLICY "Only admins can view sponsors" 
ON public.sponsors 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can submit sponsor applications" 
ON public.sponsors 
FOR INSERT 
WITH CHECK (true);

-- User_roles table: Add policy for first admin creation
CREATE POLICY "Users can create admin role if no admins exist" 
ON public.user_roles 
FOR INSERT 
WITH CHECK (
  auth.uid() = user_id AND 
  role = 'admin' AND 
  (SELECT count(*) FROM user_roles WHERE role = 'admin') = 0
);

-- Also allow admins to manage user roles (this should already work via the edge function)
CREATE POLICY "Admins can manage all user roles" 
ON public.user_roles 
FOR ALL 
USING (has_role(auth.uid(), 'admin'));