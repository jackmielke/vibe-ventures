-- Create portfolio-images storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create RLS policies for portfolio-images bucket
CREATE POLICY "Anyone can view portfolio images"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio-images');

CREATE POLICY "Authenticated users can upload portfolio images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can update their portfolio images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can delete portfolio images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);