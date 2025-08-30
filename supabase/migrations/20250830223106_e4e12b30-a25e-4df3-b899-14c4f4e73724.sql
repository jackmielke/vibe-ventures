-- Drop the restrictive policy that only allows first admin creation
DROP POLICY IF EXISTS "Users can create admin role if no admins exist" ON public.user_roles;

-- Create a more flexible policy that allows:
-- 1. First admin creation when no admins exist
-- 2. Existing admins to create new admins
-- 3. Users to create their own member roles
CREATE POLICY "Allow admin role management" ON public.user_roles
FOR INSERT 
WITH CHECK (
  -- Allow first admin creation when no admins exist
  (
    role = 'admin'::app_role 
    AND user_id = get_user_id_from_auth(auth.uid())
    AND (SELECT COUNT(*) FROM user_roles WHERE role = 'admin'::app_role) = 0
  )
  OR
  -- Allow existing admins to create new admin roles
  (
    role = 'admin'::app_role 
    AND has_role(get_user_id_from_auth(auth.uid()), 'admin'::text)
  )
  OR
  -- Allow users to create member roles for themselves
  (
    role = 'member'::app_role 
    AND user_id = get_user_id_from_auth(auth.uid())
  )
);