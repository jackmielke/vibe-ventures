-- Update the vibe coding session to use the correct community ID and make it remote
UPDATE events 
SET 
  community_id = '4202857f-13fd-4407-8906-3f8ffe63e510',
  event_type = 'virtual',
  event_location = 'Online (Zoom link to be shared)',
  updated_at = now()
WHERE title = 'Vibe Coding Session' 
  AND event_start_time = '2025-08-23 19:00:00+00';