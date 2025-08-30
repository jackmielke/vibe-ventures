-- Grant admin role to the current user using the correct internal user ID
INSERT INTO public.user_roles (user_id, role)
VALUES ('fcd21afa-5e7f-4a2a-ab66-53ce1e450faf', 'admin'::app_role)
ON CONFLICT (user_id, role) DO NOTHING;