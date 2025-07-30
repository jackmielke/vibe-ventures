-- Add experiences column to communities table
ALTER TABLE public.communities 
ADD COLUMN experiences TEXT[] DEFAULT ARRAY[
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
];