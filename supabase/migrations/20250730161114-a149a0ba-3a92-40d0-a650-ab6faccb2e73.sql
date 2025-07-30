-- Insert the Vibe Code Residency community with default experiences
INSERT INTO communities (
  name, 
  description, 
  privacy_level,
  agent_name,
  agent_instructions,
  experiences
) VALUES (
  'Vibe Code Residency',
  'A transformative tech residency experience in San Martín de los Andes, Argentina',
  'private',
  'Vibe Assistant',
  'You are a helpful assistant for the Vibe Code Residency community. Help residents with questions about the program, activities, and local area.',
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
);