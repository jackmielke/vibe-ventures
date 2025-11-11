import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch all applications data
    const { data: applications, error: appsError } = await supabase
      .from('residency_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (appsError) {
      console.error('Error fetching applications:', appsError);
      throw new Error('Failed to fetch applications data');
    }

    // Create a summary of applications for the AI
    const applicationsSummary = `
You are an AI assistant helping to analyze residency applications for the Vibe Code Residency program.

Here is the current data:
- Total applications: ${applications?.length || 0}
- Confirmed applications: ${applications?.filter(app => app.confirmation_status === 'confirmed').length || 0}
- Pending applications: ${applications?.filter(app => app.confirmation_status === 'pending').length || 0}

Application data includes fields like:
- full_name, email, telegram_handle, twitter_handle
- confirmation_status (confirmed/pending)
- payment_method (stripe/crypto/check)
- housing_option, residency_tier
- seeking_experiences (array of selected experiences)
- excited_to_build, contribution (text responses)
- boolean fields: accept_invitation, media_release_signed, cancellation_policy_agreement, has_edge_city_ticket, want_house_accommodation, planning_devconnect

You can answer questions about:
- Statistics and counts (how many applicants, confirmed, pending, etc.)
- Applicant details and demographics
- Housing preferences and payment methods
- Experience selections and interests
- Any analysis or insights about the application data

When asked about specific applicants, provide relevant details while being concise.
`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { 
            role: "system", 
            content: applicationsSummary 
          },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), 
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your Lovable AI workspace." }), 
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    
    return new Response(
      JSON.stringify({ 
        message: data.choices[0].message.content 
      }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
    
  } catch (error) {
    console.error("Error in application-chat:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Unknown error" 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
