-- Drop the existing policies on users table
DROP POLICY IF EXISTS "Users can view their own complete profile" ON public.users;
DROP POLICY IF EXISTS "Others can view limited public profile info" ON public.users;
DROP POLICY IF EXISTS "Users can view public profile info" ON public.users;

-- Create new restrictive policy: only admins and users themselves can view profiles
CREATE POLICY "Only admins and users themselves can view profiles" 
ON public.users 
FOR SELECT 
USING (
  has_role(auth.uid(), 'admin'::text) OR 
  auth.uid() = auth_user_id
);