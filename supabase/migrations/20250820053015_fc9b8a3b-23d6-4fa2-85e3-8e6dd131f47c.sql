-- Drop existing policies that use auth.uid() directly
DROP POLICY IF EXISTS "Event creators can update their events" ON public.events;
DROP POLICY IF EXISTS "Event creators can delete their events" ON public.events;

-- Create new policies that properly handle the user ID relationship
CREATE POLICY "Event creators can update their events" 
ON public.events 
FOR UPDATE 
USING (
  created_by IN (
    SELECT u.id 
    FROM users u 
    WHERE u.auth_user_id = auth.uid()
  )
);

CREATE POLICY "Event creators can delete their events" 
ON public.events 
FOR DELETE 
USING (
  created_by IN (
    SELECT u.id 
    FROM users u 
    WHERE u.auth_user_id = auth.uid()
  )
);