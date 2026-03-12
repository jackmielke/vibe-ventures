ALTER TABLE public.applications 
  ADD COLUMN housing_sorted boolean DEFAULT false,
  ADD COLUMN need_housing boolean DEFAULT false;