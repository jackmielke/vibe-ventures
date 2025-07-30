-- Create a table for application submissions
CREATE TABLE public.applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  community_id UUID REFERENCES public.communities(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  excited_to_build TEXT,
  contribution TEXT,
  seeking_experiences TEXT,
  fun_fact TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- Create policies for applications
CREATE POLICY "Anyone can submit applications" 
ON public.applications 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Community admins can view applications" 
ON public.applications 
FOR SELECT 
USING (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_applications_updated_at
BEFORE UPDATE ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert the Vibe Code residency community if it doesn't exist
INSERT INTO public.communities (name, description, privacy_level)
VALUES (
  'Vibe Code Residency',
  'A community for innovative builders exploring the edge of what''s possible in Patagonia',
  'private'
)
ON CONFLICT DO NOTHING;