import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

async function hashKey(key: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateApiKey(): string {
  const array = new Uint8Array(24);
  crypto.getRandomValues(array);
  return 'vibe_pk_' + Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Authorization required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Verify the user's auth token
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid authentication' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get the internal user ID
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('auth_user_id', user.id)
      .single();

    if (userError || !userData) {
      return new Response(
        JSON.stringify({ error: 'User not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { app_id, name, scopes, expires_in_days } = await req.json();

    if (!app_id || !name) {
      return new Response(
        JSON.stringify({ error: 'app_id and name required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Verify user owns this app
    const { data: appData, error: appError } = await supabase
      .from('registered_apps')
      .select('id, owner_user_id')
      .eq('id', app_id)
      .single();

    if (appError || !appData) {
      return new Response(
        JSON.stringify({ error: 'App not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check if user is owner or admin
    const isOwner = appData.owner_user_id === userData.id;
    const { data: roleData } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userData.id)
      .eq('role', 'admin')
      .single();

    if (!isOwner && !roleData) {
      return new Response(
        JSON.stringify({ error: 'Not authorized to create keys for this app' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate the API key
    const apiKey = generateApiKey();
    const keyPrefix = apiKey.substring(0, 12);
    const keyHash = await hashKey(apiKey);

    // Calculate expiration if provided
    let expiresAt = null;
    if (expires_in_days) {
      const expDate = new Date();
      expDate.setDate(expDate.getDate() + expires_in_days);
      expiresAt = expDate.toISOString();
    }

    // Valid scopes
    const validScopes = ['read:users', 'write:users', 'read:profile', 'auth:login', 'auth:verify'];
    const finalScopes = (scopes || ['read:profile']).filter((s: string) => validScopes.includes(s));

    // Create the API key
    const { data: keyData, error: keyError } = await supabase
      .from('api_keys')
      .insert({
        app_id,
        key_hash: keyHash,
        key_prefix: keyPrefix,
        name,
        scopes: finalScopes,
        expires_at: expiresAt
      })
      .select('id, name, scopes, expires_at, created_at')
      .single();

    if (keyError) {
      console.error('Error creating API key:', keyError);
      return new Response(
        JSON.stringify({ error: 'Failed to create API key' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`API key created for app ${app_id} by user ${userData.id}`);

    return new Response(
      JSON.stringify({
        api_key: apiKey, // Only shown once!
        key_id: keyData.id,
        name: keyData.name,
        scopes: keyData.scopes,
        expires_at: keyData.expires_at,
        created_at: keyData.created_at,
        warning: 'Store this API key securely. It will not be shown again.'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error creating API key:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
