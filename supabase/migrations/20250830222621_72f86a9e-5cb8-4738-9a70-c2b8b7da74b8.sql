-- Grant admin role to the current user
INSERT INTO public.user_roles (user_id, role)
VALUES ('18f08f2d-f922-4c83-83ea-8ce2afdfc520', 'admin'::app_role)
ON CONFLICT (user_id, role) DO NOTHING;