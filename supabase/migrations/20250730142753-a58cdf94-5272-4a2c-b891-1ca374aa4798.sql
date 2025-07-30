-- Check if the Vibe Code Residency community exists, if not create it
INSERT INTO public.communities (name, description, privacy_level, experiences) 
SELECT 'Vibe Code Residency', 
       'A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what''s possible in Patagonia.', 
       'private',
       ARRAY[
         'Live healthy',
         'Yoga', 
         'Tango dance',
         'Volunteer with daily community lunches',
         'Learn to cook traditional Argentine food',
         'Creative writing',
         'Learn/play music',
         'Drawing or exploring art',
         'Practice meditation in nature',
         'Build a native app',
         'Build a social network',
         'Create content of what we are doing',
         'Attend a hackathon',
         'Build a hardware project'
       ]
WHERE NOT EXISTS (
    SELECT 1 FROM public.communities WHERE name = 'Vibe Code Residency'
);