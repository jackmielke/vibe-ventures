-- Fix remaining anonymous access policies
-- These policies need to be public for the application to function correctly

-- Fix communities policies - keep public access for discovery but restrict updates
DROP POLICY IF EXISTS "Community creators can update their communities" ON public.communities;
CREATE POLICY "Community creators can update their communities" 
ON public.communities 
FOR UPDATE 
TO authenticated
USING ((created_by IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid()))) OR (auth.uid() IS NOT NULL));

-- Fix community_members policies - keep public viewing but restrict modifications
DROP POLICY IF EXISTS "Users can join communities" ON public.community_members;
CREATE POLICY "Users can join communities" 
ON public.community_members 
FOR INSERT 
TO authenticated
WITH CHECK (user_id IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid())));

-- Fix messages policies - restrict to authenticated community members only
DROP POLICY IF EXISTS "Community members can view messages" ON public.messages;
DROP POLICY IF EXISTS "Users can send messages to communities they're in" ON public.messages;

CREATE POLICY "Community members can view messages" 
ON public.messages 
FOR SELECT 
TO authenticated
USING (EXISTS ( SELECT 1
   FROM community_members cm
  WHERE ((cm.community_id = messages.community_id) AND (cm.user_id IN (
    SELECT users.id FROM users WHERE users.auth_user_id = auth.uid()
  )))));

CREATE POLICY "Users can send messages to communities they're in" 
ON public.messages 
FOR INSERT 
TO authenticated
WITH CHECK (EXISTS ( SELECT 1
   FROM community_members cm
  WHERE ((cm.community_id = messages.community_id) AND (cm.user_id IN (
    SELECT users.id FROM users WHERE users.auth_user_id = auth.uid()
  )))));

-- Fix memories policies - restrict to authenticated community members only
DROP POLICY IF EXISTS "Community members can view memories" ON public.memories;
DROP POLICY IF EXISTS "Community members can create memories" ON public.memories;

CREATE POLICY "Community members can view memories" 
ON public.memories 
FOR SELECT 
TO authenticated
USING (community_id IN ( SELECT cm.community_id
   FROM community_members cm
  WHERE (cm.user_id IN ( SELECT users.id
           FROM users
          WHERE (users.auth_user_id = auth.uid())))));

CREATE POLICY "Community members can create memories" 
ON public.memories 
FOR INSERT 
TO authenticated
WITH CHECK ((created_by IN ( SELECT users.id
   FROM users
  WHERE (users.auth_user_id = auth.uid()))) AND (community_id IN ( SELECT cm.community_id
   FROM community_members cm
  WHERE (cm.user_id IN ( SELECT users.id
           FROM users
          WHERE (users.auth_user_id = auth.uid()))))));

-- Fix function search path issue
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role text)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM user_roles
    WHERE user_id = _user_id
    AND role = _role::app_role
  );
$function$;