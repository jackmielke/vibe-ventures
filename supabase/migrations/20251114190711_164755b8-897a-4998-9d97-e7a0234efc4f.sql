-- Create project_likes table to track user likes
CREATE TABLE IF NOT EXISTS public.project_likes (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(project_id, user_id)
);

-- Enable RLS
ALTER TABLE public.project_likes ENABLE ROW LEVEL SECURITY;

-- Anyone can view like counts
CREATE POLICY "Anyone can view project likes"
  ON public.project_likes
  FOR SELECT
  USING (true);

-- Authenticated users can like projects
CREATE POLICY "Authenticated users can like projects"
  ON public.project_likes
  FOR INSERT
  WITH CHECK (
    user_id IN (
      SELECT id FROM users WHERE auth_user_id = auth.uid()
    )
  );

-- Users can unlike their own likes
CREATE POLICY "Users can unlike projects"
  ON public.project_likes
  FOR DELETE
  USING (
    user_id IN (
      SELECT id FROM users WHERE auth_user_id = auth.uid()
    )
  );

-- Create index for better performance
CREATE INDEX idx_project_likes_project_id ON public.project_likes(project_id);
CREATE INDEX idx_project_likes_user_id ON public.project_likes(user_id);