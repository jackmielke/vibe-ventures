-- Give the logged-in user admin access
INSERT INTO public.user_roles (user_id, role)
VALUES ('18f08f2d-f922-4c83-83ea-8ce2afdfc520', 'admin');