import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-api-key',
};

async function hashKey(key: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return 'vibe_at_' + Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyApiKey(supabase: any, apiKey: string) {
  const keyPrefix = apiKey.substring(0, 12);
  const keyHash = await hashKey(apiKey);
  
  const { data, error } = await supabase
    .rpc('verify_api_key', { key_prefix: keyPrefix, key_hash: keyHash });
  
  if (error || !data || data.length === 0) return null;
  return data[0].is_valid ? data[0] : null;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = req.headers.get('x-api-key');
    
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'API key required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Verify API key
    const keyInfo = await verifyApiKey(supabase, apiKey);
    if (!keyInfo) {
      return new Response(
        JSON.stringify({ error: 'Invalid API key' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check auth:login scope
    if (!keyInfo.scopes.includes('auth:login')) {
      return new Response(
        JSON.stringify({ error: 'Insufficient permissions. Required: auth:login' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { email, password, grant_type } = await req.json();

    if (grant_type !== 'password') {
      return new Response(
        JSON.stringify({ error: 'Only password grant type supported' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'Email and password required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Authenticate with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !authData.user) {
      console.log('Authentication failed:', authError);
      return new Response(
        JSON.stringify({ error: 'Invalid credentials' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get the internal user ID
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id, name, email, universal_id')
      .eq('auth_user_id', authData.user.id)
      .single();

    if (userError || !userData) {
      return new Response(
        JSON.stringify({ error: 'User profile not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate access token for this app
    const accessToken = generateToken();
    const tokenHash = await hashKey(accessToken);
    
    // Token expires in 24 hours
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    // Determine scopes for the token (intersection of app scopes and reasonable user scopes)
    const tokenScopes = keyInfo.scopes.filter((s: string) => 
      ['read:profile', 'read:users'].includes(s)
    );

    // Store the access token
    const { error: tokenError } = await supabase
      .from('app_access_tokens')
      .insert({
        app_id: keyInfo.app_id,
        user_id: userData.id,
        token_hash: tokenHash,
        scopes: tokenScopes,
        expires_at: expiresAt.toISOString()
      });

    if (tokenError) {
      console.error('Error storing token:', tokenError);
      return new Response(
        JSON.stringify({ error: 'Failed to create access token' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Token issued for user ${userData.id} to app ${keyInfo.app_name}`);

    return new Response(
      JSON.stringify({
        access_token: accessToken,
        token_type: 'Bearer',
        expires_in: 86400, // 24 hours in seconds
        expires_at: expiresAt.toISOString(),
        user: {
          id: userData.id,
          universal_id: userData.universal_id,
          name: userData.name,
          email: userData.email
        },
        scopes: tokenScopes
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in token exchange:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
