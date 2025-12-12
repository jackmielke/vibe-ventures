-- Create notes table for the notes mini-app
CREATE TABLE public.notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  community_id UUID NOT NULL REFERENCES public.communities(id) ON DELETE CASCADE,
  created_by UUID REFERENCES public.users(id),
  title TEXT NOT NULL DEFAULT 'Untitled',
  content TEXT,
  tags TEXT[] DEFAULT '{}',
  is_pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

-- Community members can view notes in their community
CREATE POLICY "Community members can view notes"
ON public.notes
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM community_members cm
    JOIN users u ON cm.user_id = u.id
    WHERE cm.community_id = notes.community_id
    AND u.auth_user_id = auth.uid()
  )
);

-- Community members can create notes
CREATE POLICY "Community members can create notes"
ON public.notes
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM community_members cm
    JOIN users u ON cm.user_id = u.id
    WHERE cm.community_id = notes.community_id
    AND u.auth_user_id = auth.uid()
  )
);

-- Note creators and admins can update notes
CREATE POLICY "Creators and admins can update notes"
ON public.notes
FOR UPDATE
USING (
  (created_by IN (SELECT id FROM users WHERE auth_user_id = auth.uid()))
  OR is_community_admin(community_id, auth.uid())
);

-- Note creators and admins can delete notes
CREATE POLICY "Creators and admins can delete notes"
ON public.notes
FOR DELETE
USING (
  (created_by IN (SELECT id FROM users WHERE auth_user_id = auth.uid()))
  OR is_community_admin(community_id, auth.uid())
);

-- Create updated_at trigger
CREATE TRIGGER update_notes_updated_at
BEFORE UPDATE ON public.notes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();