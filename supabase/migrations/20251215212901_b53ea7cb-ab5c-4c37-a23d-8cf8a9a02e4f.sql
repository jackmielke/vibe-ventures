-- Add is_visible column to gallery_photos table
ALTER TABLE public.gallery_photos 
ADD COLUMN is_visible boolean NOT NULL DEFAULT true;