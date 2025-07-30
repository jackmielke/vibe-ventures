-- Add intro message and suggested messages for community agents
ALTER TABLE public.communities 
ADD COLUMN agent_intro_message text,
ADD COLUMN agent_suggested_messages text[];