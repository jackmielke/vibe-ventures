-- Add policy for public viewing of gallery photos
CREATE POLICY "Anyone can view gallery photos" 
ON public.gallery_photos 
FOR SELECT 
USING (true);