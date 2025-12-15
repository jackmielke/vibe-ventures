-- Add display_order column to gallery_photos for custom ordering
ALTER TABLE public.gallery_photos 
ADD COLUMN display_order integer DEFAULT 0;

-- Create an index for efficient ordering queries
CREATE INDEX idx_gallery_photos_display_order ON public.gallery_photos(display_order);