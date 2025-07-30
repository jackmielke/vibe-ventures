-- Remove "Ride a horse" from the experiences array and update the default
UPDATE public.communities 
SET experiences = ARRAY[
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
WHERE name = 'Vibe Code Residency';