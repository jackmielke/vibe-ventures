-- Create storage bucket for portfolio project images (if not exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- Drop and recreate policies with unique names for portfolio-images bucket
DROP POLICY IF EXISTS "Portfolio images public access" ON storage.objects;
DROP POLICY IF EXISTS "Portfolio images insert" ON storage.objects;
DROP POLICY IF EXISTS "Portfolio images update" ON storage.objects;
DROP POLICY IF EXISTS "Portfolio images delete" ON storage.objects;

-- Allow anyone to view portfolio images (public bucket)
CREATE POLICY "Portfolio images public access"
ON storage.objects
FOR SELECT
USING (bucket_id = 'portfolio-images');

-- Allow authenticated users to upload portfolio images
CREATE POLICY "Portfolio images insert"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to update portfolio images
CREATE POLICY "Portfolio images update"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete portfolio images
CREATE POLICY "Portfolio images delete"
ON storage.objects
FOR DELETE
USING (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');