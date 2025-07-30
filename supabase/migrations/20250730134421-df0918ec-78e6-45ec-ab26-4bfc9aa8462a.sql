-- Add agent configuration fields to communities table
ALTER TABLE public.communities 
ADD COLUMN agent_name text DEFAULT 'Community Assistant',
ADD COLUMN agent_instructions text DEFAULT 'You are a helpful community assistant.',
ADD COLUMN agent_avatar_url text;