-- Update RLS policy for events to require authentication
DROP POLICY IF EXISTS "Users can view public events or events in their communities" ON events;

CREATE POLICY "Authenticated users can view public events or events in their communities" 
ON events 
FOR SELECT 
USING (
  auth.uid() IS NOT NULL AND (
    is_public = true OR 
    EXISTS (
      SELECT 1 
      FROM community_members 
      WHERE community_members.community_id = events.community_id 
      AND community_members.user_id = auth.uid()
    )
  )
);