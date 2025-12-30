-- Add display_order column to projects table for reordering
ALTER TABLE public.projects 
ADD COLUMN display_order integer DEFAULT 0;

-- Set initial display_order based on created_at (newest first = lower number)
WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY community_id ORDER BY created_at DESC) as rn
  FROM public.projects
)
UPDATE public.projects p
SET display_order = r.rn
FROM ranked r
WHERE p.id = r.id;