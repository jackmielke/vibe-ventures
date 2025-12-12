-- Allow community admins to add members
CREATE POLICY "Community admins can add members"
ON public.community_members
FOR INSERT
WITH CHECK (is_community_admin(community_id, auth.uid()));