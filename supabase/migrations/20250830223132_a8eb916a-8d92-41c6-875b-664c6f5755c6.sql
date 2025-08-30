-- Grant admin access to your account directly
INSERT INTO public.user_roles (user_id, role)
VALUES ('fcd21afa-5e7f-4a2a-ab66-53ce1e450faf', 'admin'::app_role)
ON CONFLICT (user_id, role) DO NOTHING;