-- Fix anonymous access policies by restricting to authenticated users only
-- Update policies to require authentication where appropriate

-- Fix applications table - only allow authenticated admins to view
DROP POLICY IF EXISTS "Only admins can view applications" ON public.applications;
CREATE POLICY "Only admins can view applications" 
ON public.applications 
FOR SELECT 
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Fix sponsors table - only allow authenticated admins to view  
DROP POLICY IF EXISTS "Only admins can view sponsors" ON public.sponsors;
CREATE POLICY "Only admins can view sponsors" 
ON public.sponsors 
FOR SELECT 
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Fix user_roles table - restrict to authenticated users
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;

CREATE POLICY "Users can view their own roles" 
ON public.user_roles 
FOR SELECT 
TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Admins can view all roles" 
ON public.user_roles 
FOR SELECT 
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Fix users table - admin policy should be restricted to authenticated
DROP POLICY IF EXISTS "Admins can view all user details" ON public.users;
CREATE POLICY "Admins can view all user details" 
ON public.users 
FOR ALL 
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Update community members policies to require authentication for modifications
DROP POLICY IF EXISTS "Users can leave communities" ON public.community_members;
CREATE POLICY "Users can leave communities" 
ON public.community_members 
FOR DELETE 
TO authenticated
USING (user_id IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid())));

-- Update memories policies to require authentication
DROP POLICY IF EXISTS "Users can update their own memories" ON public.memories;
DROP POLICY IF EXISTS "Users can delete their own memories" ON public.memories;

CREATE POLICY "Users can update their own memories" 
ON public.memories 
FOR UPDATE 
TO authenticated
USING (created_by IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid())));

CREATE POLICY "Users can delete their own memories" 
ON public.memories 
FOR DELETE 
TO authenticated
USING (created_by IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid())));

-- Update messages policies to require authentication
DROP POLICY IF EXISTS "Users can update their own messages" ON public.messages;
DROP POLICY IF EXISTS "Users can delete their own messages" ON public.messages;

CREATE POLICY "Users can update their own messages" 
ON public.messages 
FOR UPDATE 
TO authenticated
USING (sender_id = auth.uid());

CREATE POLICY "Users can delete their own messages" 
ON public.messages 
FOR DELETE 
TO authenticated
USING (sender_id = auth.uid());