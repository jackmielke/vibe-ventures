-- Fix RLS policies for event_attendees table to properly handle user ID relationship

-- Drop existing policies that use auth.uid() directly
DROP POLICY IF EXISTS "Users can manage their own RSVP" ON public.event_attendees;
DROP POLICY IF EXISTS "Users can view attendees for events they can see" ON public.event_attendees;

-- Create new policies that properly handle the user ID relationship
CREATE POLICY "Users can manage their own RSVP" 
ON public.event_attendees 
FOR ALL 
USING (
  user_id IN (
    SELECT u.id 
    FROM users u 
    WHERE u.auth_user_id = auth.uid()
  )
);

CREATE POLICY "Users can view attendees for events they can see" 
ON public.event_attendees 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1
    FROM (events e
      JOIN community_members cm ON (e.community_id = cm.community_id))
    WHERE (
      e.id = event_attendees.event_id 
      AND cm.user_id IN (
        SELECT u.id 
        FROM users u 
        WHERE u.auth_user_id = auth.uid()
      )
    )
  )
);