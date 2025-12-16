-- Add background image URL column to residencies
ALTER TABLE public.residencies 
ADD COLUMN background_image_url text;