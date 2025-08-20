-- Add a vibe coding session event for this Saturday at noon PT
INSERT INTO events (
  title,
  description,
  event_start_time,
  event_end_time,
  event_location,
  event_type,
  community_id,
  created_by,
  event_status,
  is_public,
  registration_required
) VALUES (
  'Vibe Coding Session',
  'A relaxed coding get-together and hangout session. Bring your projects, collaborate, and enjoy the creative energy of fellow developers. Perfect for working on side projects, learning new technologies, or just coding in good company.',
  '2025-08-23 19:00:00+00',  -- Saturday noon PT (19:00 UTC)
  '2025-08-23 21:00:00+00',  -- 2 hours duration
  'Vibe Code Residency',
  'in-person',
  'b59aaee3-5e78-4daf-81ba-18f5e42156a1',  -- SuperConnector Core community
  'b1be349d-06a5-46d1-aad5-9274184674d6',  -- Use existing user as creator
  'published',
  true,
  false
);