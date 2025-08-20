-- Update events RLS policy to allow anonymous users to view public events
DROP POLICY IF EXISTS "Authenticated users can view public events or events in their c" ON public.events;

CREATE POLICY "Anyone can view public events, members can view community events" 
ON public.events 
FOR SELECT 
USING (
  (is_public = true) OR 
  (auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 
    FROM community_members 
    WHERE community_members.community_id = events.community_id 
    AND community_members.user_id = auth.uid()
  ))
);

-- Update event_attendees policy to be more specific about viewing attendees
DROP POLICY IF EXISTS "Users can view attendees for events they can see" ON public.event_attendees;

CREATE POLICY "Anyone can view attendee counts for public events" 
ON public.event_attendees 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 
    FROM events e 
    WHERE e.id = event_attendees.event_id 
    AND (
      e.is_public = true OR 
      (auth.uid() IS NOT NULL AND EXISTS (
        SELECT 1 
        FROM community_members cm 
        WHERE cm.community_id = e.community_id 
        AND cm.user_id = auth.uid()
      ))
    )
  )
);