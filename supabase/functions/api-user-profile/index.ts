import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-api-key, x-access-token',
};

async function hashKey(key: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyApiKey(supabase: any, apiKey: string) {
  const keyPrefix = apiKey.substring(0, 12);
  const keyHash = await hashKey(apiKey);
  
  const { data, error } = await supabase
    .rpc('verify_api_key', { key_prefix: keyPrefix, key_hash: keyHash });
  
  if (error || !data || data.length === 0) return null;
  return data[0].is_valid ? data[0] : null;
}

async function verifyAccessToken(supabase: any, token: string) {
  const tokenHash = await hashKey(token);
  
  const { data, error } = await supabase
    .from('app_access_tokens')
    .select('*, registered_apps(name)')
    .eq('token_hash', tokenHash)
    .is('revoked_at', null)
    .gt('expires_at', new Date().toISOString())
    .single();
  
  if (error || !data) return null;
  return data;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const startTime = Date.now();

  try {
    const apiKey = req.headers.get('x-api-key');
    const accessToken = req.headers.get('x-access-token');
    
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

    // Check required scopes
    const hasReadProfile = keyInfo.scopes.includes('read:profile');
    const hasReadUsers = keyInfo.scopes.includes('read:users');
    
    if (!hasReadProfile && !hasReadUsers) {
      return new Response(
        JSON.stringify({ error: 'Insufficient permissions. Required: read:profile or read:users' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const url = new URL(req.url);
    const userId = url.searchParams.get('user_id');
    
    let targetUserId: string | null = null;

    // If access token provided, get user from token
    if (accessToken) {
      const tokenData = await verifyAccessToken(supabase, accessToken);
      if (!tokenData) {
        return new Response(
          JSON.stringify({ error: 'Invalid or expired access token' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      targetUserId = tokenData.user_id;
    } else if (userId && hasReadUsers) {
      // Admin apps with read:users can query any user
      targetUserId = userId;
    } else {
      return new Response(
        JSON.stringify({ error: 'Access token or user_id required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch user profile
    const { data: user, error: userError } = await supabase
      .from('users')
      .select(`
        id,
        universal_id,
        name,
        username,
        email,
        bio,
        headline,
        avatar_url,
        profile_picture_url,
        interests_skills,
        twitter_handle,
        instagram_handle,
        created_at,
        is_claimed
      `)
      .eq('id', targetUserId)
      .single();

    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: 'User not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch user's community memberships
    const { data: memberships } = await supabase
      .from('community_members')
      .select(`
        role,
        joined_at,
        communities:community_id (
          id,
          name,
          universal_id
        )
      `)
      .eq('user_id', targetUserId);

    // Log the request
    await supabase.from('api_request_logs').insert({
      app_id: keyInfo.app_id,
      endpoint: '/api-user-profile',
      method: req.method,
      status_code: 200,
      response_time_ms: Date.now() - startTime,
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      user_agent: req.headers.get('user-agent')
    });

    console.log(`Profile fetched for user ${targetUserId} by app ${keyInfo.app_name}`);

    return new Response(
      JSON.stringify({
        user: {
          ...user,
          communities: memberships?.map(m => ({
            ...m.communities,
            role: m.role,
            joined_at: m.joined_at
          })) || []
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error fetching user profile:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
