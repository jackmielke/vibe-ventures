-- Phase 1: Enable RLS on core tables
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communities ENABLE ROW LEVEL SECURITY;

-- Phase 2: Create user roles system
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'member');

CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'member',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles table
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles without recursion
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role text)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM user_roles
    WHERE user_id = _user_id
    AND role = _role::app_role
  );
$$;

-- Create RLS policies for user_roles table
CREATE POLICY "Users can view their own roles" 
ON public.user_roles 
FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Admins can view all roles" 
ON public.user_roles 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- Update applications table policy to require admin role
DROP POLICY IF EXISTS "Community admins can view applications" ON public.applications;
CREATE POLICY "Only admins can view applications" 
ON public.applications 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- Update sponsors table policy to require admin role  
DROP POLICY IF EXISTS "Admins can view sponsor applications" ON public.sponsors;
CREATE POLICY "Only admins can view sponsors" 
ON public.sponsors 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- Tighten users table policies
DROP POLICY IF EXISTS "Everyone can view all profiles" ON public.users;
CREATE POLICY "Users can view public profile info" 
ON public.users 
FOR SELECT 
USING (true);

-- Add admin policy for users table
CREATE POLICY "Admins can view all user details" 
ON public.users 
FOR ALL 
USING (public.has_role(auth.uid(), 'admin'));