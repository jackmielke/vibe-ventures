import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Create checkout function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      console.error("STRIPE_SECRET_KEY not found");
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }

    const { email } = await req.json();
    console.log("Processing checkout for email:", email);

    // Initialize Stripe in test mode
    const stripe = new Stripe(stripeKey, { 
      apiVersion: "2023-10-16"
    });

    // Initialize Supabase with service role for secure writes
    const supabaseServiceRole = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const origin = req.headers.get("origin") || "http://localhost:3000";
    
    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Standard Ticket - Vibe Code Residency",
              description: "Your Vibe Code Residency ticket includes a daily co-working ritual (daily vibes + code), shared space to gather and eat (meals not included), fireside chats, guest speakers, vibe coding with kids, and other community events - plus we'll be your directors for exploring Edge City and making sure you're plugged into the best people and happenings.",
            },
            unit_amount: 45000, // $450.00 in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      metadata: {
        email: email,
      },
    });

    console.log("Stripe session created:", session.id);

    // Create order record in database
    const { data: orderData, error: orderError } = await supabaseServiceRole
      .from("orders")
      .insert({
        email: email,
        stripe_session_id: session.id,
        status: "pending",
        amount: 45000,
        currency: "usd",
        product_name: "Standard Ticket - Vibe Code Residency",
      })
      .select()
      .single();

    if (orderError) {
      console.error("Error creating order:", orderError);
      throw new Error(`Failed to create order: ${orderError.message}`);
    }

    console.log("Order created:", orderData.id);

    return new Response(JSON.stringify({ 
      url: session.url,
      sessionId: session.id 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error("Error in create-checkout:", error);
    return new Response(JSON.stringify({ 
      error: error.message || "Internal server error" 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});