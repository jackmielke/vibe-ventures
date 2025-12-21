-- Create enum for API key scopes
CREATE TYPE public.api_scope AS ENUM ('read:users', 'write:users', 'read:profile', 'auth:login', 'auth:verify');

-- Registered external applications
CREATE TABLE public.registered_apps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    owner_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    redirect_uris TEXT[] DEFAULT '{}',
    allowed_origins TEXT[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- API keys for apps
CREATE TABLE public.api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID REFERENCES public.registered_apps(id) ON DELETE CASCADE NOT NULL,
    key_hash TEXT NOT NULL, -- Store hashed version of the key
    key_prefix TEXT NOT NULL, -- First 8 chars for identification (e.g., "vibe_pk_")
    name TEXT NOT NULL,
    scopes api_scope[] DEFAULT '{read:profile}',
    rate_limit_per_minute INTEGER DEFAULT 60,
    last_used_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Access tokens issued to apps for specific users
CREATE TABLE public.app_access_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID REFERENCES public.registered_apps(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    token_hash TEXT NOT NULL,
    scopes api_scope[] NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    revoked_at TIMESTAMPTZ
);

-- API request logs for analytics
CREATE TABLE public.api_request_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID REFERENCES public.registered_apps(id) ON DELETE SET NULL,
    api_key_id UUID REFERENCES public.api_keys(id) ON DELETE SET NULL,
    endpoint TEXT NOT NULL,
    method TEXT NOT NULL,
    status_code INTEGER,
    response_time_ms INTEGER,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.registered_apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_access_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_request_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for registered_apps
CREATE POLICY "App owners can manage their apps"
ON public.registered_apps FOR ALL
USING (owner_user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()))
WITH CHECK (owner_user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Super admins can manage all apps"
ON public.registered_apps FOR ALL
USING (has_role(auth.uid(), 'admin'))
WITH CHECK (has_role(auth.uid(), 'admin'));

-- RLS Policies for api_keys
CREATE POLICY "App owners can manage their API keys"
ON public.api_keys FOR ALL
USING (app_id IN (
    SELECT id FROM registered_apps 
    WHERE owner_user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
))
WITH CHECK (app_id IN (
    SELECT id FROM registered_apps 
    WHERE owner_user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
));

CREATE POLICY "Super admins can view all API keys"
ON public.api_keys FOR SELECT
USING (has_role(auth.uid(), 'admin'));

-- RLS Policies for app_access_tokens
CREATE POLICY "Users can view their own tokens"
ON public.app_access_tokens FOR SELECT
USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can revoke their own tokens"
ON public.app_access_tokens FOR UPDATE
USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Edge functions can manage tokens"
ON public.app_access_tokens FOR ALL
USING (true)
WITH CHECK (true);

-- RLS Policies for api_request_logs
CREATE POLICY "App owners can view their request logs"
ON public.api_request_logs FOR SELECT
USING (app_id IN (
    SELECT id FROM registered_apps 
    WHERE owner_user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
));

CREATE POLICY "Edge functions can insert logs"
ON public.api_request_logs FOR INSERT
WITH CHECK (true);

-- Function to verify API key (security definer to bypass RLS)
CREATE OR REPLACE FUNCTION public.verify_api_key(key_prefix TEXT, key_hash TEXT)
RETURNS TABLE (
    app_id UUID,
    app_name TEXT,
    scopes api_scope[],
    rate_limit INTEGER,
    is_valid BOOLEAN
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT 
        ra.id as app_id,
        ra.name as app_name,
        ak.scopes,
        ak.rate_limit_per_minute as rate_limit,
        (ak.is_active AND ra.is_active AND (ak.expires_at IS NULL OR ak.expires_at > now())) as is_valid
    FROM api_keys ak
    JOIN registered_apps ra ON ak.app_id = ra.id
    WHERE ak.key_prefix = verify_api_key.key_prefix
    AND ak.key_hash = verify_api_key.key_hash
    LIMIT 1;
$$;

-- Indexes for performance
CREATE INDEX idx_api_keys_prefix ON public.api_keys(key_prefix);
CREATE INDEX idx_api_keys_app_id ON public.api_keys(app_id);
CREATE INDEX idx_app_access_tokens_user_id ON public.app_access_tokens(user_id);
CREATE INDEX idx_app_access_tokens_app_id ON public.app_access_tokens(app_id);
CREATE INDEX idx_api_request_logs_app_id ON public.api_request_logs(app_id);
CREATE INDEX idx_api_request_logs_created_at ON public.api_request_logs(created_at DESC);

-- Trigger for updated_at
CREATE TRIGGER update_registered_apps_updated_at
BEFORE UPDATE ON public.registered_apps
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();