const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const POOL_ADDRESS = '0xb5372a56c5a5002e711991eef3b917c9a99cc110';
const GECKO_API_URL = `https://api.geckoterminal.com/api/v2/networks/base/pools/${POOL_ADDRESS}`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const response = await fetch(GECKO_API_URL, {
      headers: { 'Accept': 'application/json' },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('GeckoTerminal API error:', response.status, errorText);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch pool data' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const pool = data?.data?.attributes;

    if (!pool) {
      return new Response(
        JSON.stringify({ error: 'Invalid pool data' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const result = {
      name: pool.name,
      price_usd: pool.base_token_price_usd,
      price_native: pool.base_token_price_native_currency,
      fdv_usd: pool.fdv_usd,
      market_cap_usd: pool.market_cap_usd,
      volume_24h: pool.volume_usd?.h24,
      volume_6h: pool.volume_usd?.h6,
      volume_1h: pool.volume_usd?.h1,
      reserve_usd: pool.reserve_in_usd,
      price_change_5m: pool.price_change_percentage?.m5,
      price_change_1h: pool.price_change_percentage?.h1,
      price_change_6h: pool.price_change_percentage?.h6,
      price_change_24h: pool.price_change_percentage?.h24,
      buys_24h: pool.transactions?.h24?.buys,
      sells_24h: pool.transactions?.h24?.sells,
      pool_created_at: pool.pool_created_at,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Edge function error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
