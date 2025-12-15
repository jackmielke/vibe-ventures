-- Create residencies table
CREATE TABLE public.residencies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  country TEXT,
  start_date DATE,
  end_date DATE,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('completed', 'upcoming', 'scouting', 'partner')),
  description TEXT,
  gradient_from TEXT DEFAULT '#06b6d4',
  gradient_to TEXT DEFAULT '#0891b2',
  external_url TEXT,
  internal_path TEXT,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER DEFAULT 0,
  community_id UUID REFERENCES public.communities(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.residencies ENABLE ROW LEVEL SECURITY;

-- Anyone can view visible residencies
CREATE POLICY "Anyone can view visible residencies"
ON public.residencies FOR SELECT
USING (is_visible = true);

-- Community admins can manage residencies
CREATE POLICY "Admins can manage residencies"
ON public.residencies FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM user_roles ur
    JOIN users u ON ur.user_id = u.id
    WHERE u.auth_user_id = auth.uid()
    AND ur.role = 'admin'
  )
);

-- Create trigger for updated_at
CREATE TRIGGER update_residencies_updated_at
BEFORE UPDATE ON public.residencies
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial data
INSERT INTO public.residencies (name, location, country, start_date, end_date, status, description, gradient_from, gradient_to, internal_path, display_order) VALUES
('Patagonia', 'San Martín de los Andes', 'Argentina', '2025-10-18', '2025-11-15', 'completed', 'Our inaugural residency. A beautiful mountain town and infinite inspiration.', '#fbbf24', '#f59e0b', '/blog', 1),
('Edge Esmeralda', 'Healdsburg, CA', 'USA', '2026-05-01', '2026-06-30', 'partner', 'A month-long popup village for people building a brighter future.', '#10b981', '#14b8a6', NULL, 2),
('Koh Phangan', 'Koh Phangan', 'Thailand', '2026-09-01', '2026-10-31', 'upcoming', 'Return to paradise. More details coming soon.', '#06b6d4', '#0891b2', NULL, 3),
('Japan', 'Tokyo', 'Japan', '2026-09-01', '2026-09-30', 'scouting', 'Ancient temples, future tech. Where tradition meets innovation.', '#f43f5e', '#fb923c', NULL, 4),
('India', 'Mumbai', 'India', '2026-11-01', '2026-11-30', 'scouting', 'Spirituality, startups, and spice. The next frontier.', '#a855f7', '#ec4899', NULL, 5);