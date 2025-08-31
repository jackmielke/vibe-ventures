-- Add confirmation fields to the applications table
ALTER TABLE public.applications 
ADD COLUMN confirmation_status text DEFAULT 'pending',
ADD COLUMN accept_invitation boolean DEFAULT false,
ADD COLUMN edge_city_ticket boolean DEFAULT false,
ADD COLUMN housing_option text,
ADD COLUMN hotel_room text,
ADD COLUMN payment_method text,
ADD COLUMN food_preferences text,
ADD COLUMN media_release boolean DEFAULT false,
ADD COLUMN cancellation_policy boolean DEFAULT false,
ADD COLUMN confirmed_at timestamp with time zone;

-- Add index for faster email lookups
CREATE INDEX idx_applications_email ON public.applications(email);

-- Add constraint to ensure valid confirmation status
ALTER TABLE public.applications 
ADD CONSTRAINT valid_confirmation_status 
CHECK (confirmation_status IN ('pending', 'confirmed', 'incomplete'));

-- Add constraint to ensure valid housing options
ALTER TABLE public.applications 
ADD CONSTRAINT valid_housing_option 
CHECK (housing_option IS NULL OR housing_option IN ('residency-house', 'official-hotel', 'other'));

-- Add constraint to ensure valid payment methods
ALTER TABLE public.applications 
ADD CONSTRAINT valid_payment_method 
CHECK (payment_method IS NULL OR payment_method IN ('wire', 'paypal', 'venmo', 'other'));