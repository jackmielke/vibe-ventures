-- Add is_featured column to events table for homepage display
ALTER TABLE public.events 
ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;

-- Create index for faster featured event queries
CREATE INDEX IF NOT EXISTS idx_events_is_featured ON public.events(is_featured) WHERE is_featured = true;