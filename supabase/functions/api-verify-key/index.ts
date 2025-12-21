import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-api-key',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = req.headers.get('x-api-key');
    
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'API key required', valid: false }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Extract prefix (first 12 chars like "vibe_pk_xxxx")
    const keyPrefix = apiKey.substring(0, 12);
    
    // Hash the full key for comparison
    const encoder = new TextEncoder();
    const data = encoder.encode(apiKey);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const keyHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Verify the API key using the database function
    const { data: keyData, error: keyError } = await supabase
      .rpc('verify_api_key', { key_prefix: keyPrefix, key_hash: keyHash });

    if (keyError || !keyData || keyData.length === 0) {
      console.log('API key verification failed:', keyError);
      return new Response(
        JSON.stringify({ error: 'Invalid API key', valid: false }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const keyInfo = keyData[0];
    
    if (!keyInfo.is_valid) {
      return new Response(
        JSON.stringify({ error: 'API key expired or inactive', valid: false }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Update last_used_at
    await supabase
      .from('api_keys')
      .update({ last_used_at: new Date().toISOString() })
      .eq('key_prefix', keyPrefix);

    console.log(`API key verified for app: ${keyInfo.app_name}`);

    return new Response(
      JSON.stringify({
        valid: true,
        app_id: keyInfo.app_id,
        app_name: keyInfo.app_name,
        scopes: keyInfo.scopes,
        rate_limit: keyInfo.rate_limit
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error verifying API key:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', valid: false }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
