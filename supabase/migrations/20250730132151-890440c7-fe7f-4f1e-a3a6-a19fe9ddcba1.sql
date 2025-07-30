-- Update applications table to handle multiple experiences as an array
ALTER TABLE public.applications 
DROP COLUMN fun_fact,
ALTER COLUMN seeking_experiences TYPE text[] USING ARRAY[seeking_experiences];