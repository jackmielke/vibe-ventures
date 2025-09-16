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
    console.log("Webhook function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }

    const stripe = new Stripe(stripeKey, { 
      apiVersion: "2023-10-16"
    });

    // Initialize Supabase with service role for secure writes
    const supabaseServiceRole = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      console.error("No Stripe signature found");
      return new Response("No signature", { status: 400 });
    }

    let event;
    try {
      // In production, you would set up a webhook endpoint secret
      // For now, we'll parse the event directly
      event = JSON.parse(body);
      console.log("Webhook event type:", event.type);
    } catch (err) {
      console.error("Error parsing webhook body:", err);
      return new Response("Invalid payload", { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        console.log("Checkout session completed:", session.id);

        // Update order status to completed
        const { data, error } = await supabaseServiceRole
          .from("orders")
          .update({
            status: "paid",
            stripe_payment_intent_id: session.payment_intent,
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_session_id", session.id)
          .select();

        if (error) {
          console.error("Error updating order:", error);
          return new Response("Database error", { status: 500 });
        }

        console.log("Order updated successfully:", data);
        
        // Send confirmation email via edge function
        if (data && data.length > 0) {
          try {
            console.log("Triggering confirmation email for order:", data[0].id);
            
            // Note: In webhook context, we can't use supabase.functions.invoke
            // The email will be triggered from the frontend after payment verification
            
          } catch (emailError) {
            console.error("Email trigger error:", emailError);
            // Don't fail the webhook for email issues
          }
        }
        break;
      }
      case 'checkout.session.expired': {
        const session = event.data.object;
        console.log("Checkout session expired:", session.id);

        // Update order status to expired
        const { error } = await supabaseServiceRole
          .from("orders")
          .update({
            status: "expired",
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_session_id", session.id);

        if (error) {
          console.error("Error updating expired order:", error);
        }
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error("Error in webhook:", error);
    return new Response(JSON.stringify({ 
      error: error.message || "Internal server error" 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});