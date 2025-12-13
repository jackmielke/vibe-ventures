-- Create gallery_photos table
CREATE TABLE public.gallery_photos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  community_id UUID NOT NULL REFERENCES public.communities(id) ON DELETE CASCADE,
  uploaded_by UUID REFERENCES public.users(id),
  image_url TEXT NOT NULL,
  title TEXT,
  description TEXT,
  residency_name TEXT, -- e.g., 'patagonia', 'thailand', 'esmeralda'
  tags TEXT[] DEFAULT '{}'::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;

-- Community members can view photos
CREATE POLICY "Community members can view gallery photos"
ON public.gallery_photos
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM community_members cm
    JOIN users u ON cm.user_id = u.id
    WHERE cm.community_id = gallery_photos.community_id
    AND u.auth_user_id = auth.uid()
  )
);

-- Community members can upload photos
CREATE POLICY "Community members can upload photos"
ON public.gallery_photos
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM community_members cm
    JOIN users u ON cm.user_id = u.id
    WHERE cm.community_id = gallery_photos.community_id
    AND u.auth_user_id = auth.uid()
  )
);

-- Users can update their own photos or admins can update any
CREATE POLICY "Users can update own photos or admins can update any"
ON public.gallery_photos
FOR UPDATE
USING (
  uploaded_by IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
  OR is_community_admin(community_id, auth.uid())
);

-- Users can delete their own photos or admins can delete any
CREATE POLICY "Users can delete own photos or admins can delete any"
ON public.gallery_photos
FOR DELETE
USING (
  uploaded_by IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
  OR is_community_admin(community_id, auth.uid())
);

-- Create trigger for updated_at
CREATE TRIGGER update_gallery_photos_updated_at
BEFORE UPDATE ON public.gallery_photos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for gallery photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery-photos', 'gallery-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for gallery photos bucket
CREATE POLICY "Anyone can view gallery photos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'gallery-photos');

CREATE POLICY "Authenticated users can upload gallery photos"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'gallery-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own gallery photos"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'gallery-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete their own gallery photos"
ON storage.objects
FOR DELETE
USING (bucket_id = 'gallery-photos' AND auth.uid() IS NOT NULL);