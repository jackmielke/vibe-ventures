-- Add residency_tier column to applications table
ALTER TABLE public.applications 
ADD COLUMN residency_tier TEXT;