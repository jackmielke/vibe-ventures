import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ConfirmationEmailRequest {
  email: string;
  orderId: string;
  amount: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, orderId, amount }: ConfirmationEmailRequest = await req.json();
    
    console.log("Sending confirmation email to:", email);

    const emailResponse = await resend.emails.send({
      from: "Vibe Code Residency <noreply@vibetech.xyz>",
      to: [email],
      subject: "🔥 YOU'RE IN! Welcome to Vibe Code Residency",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to Vibe Code Residency!</title>
          <style>
            body { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; 
              line-height: 1.6; 
              color: #333; 
              max-width: 600px; 
              margin: 0 auto; 
              padding: 20px; 
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            .container { 
              background: white; 
              border-radius: 20px; 
              padding: 40px; 
              box-shadow: 0 10px 30px rgba(0,0,0,0.1); 
            }
            .header { 
              text-align: center; 
              margin-bottom: 30px; 
            }
            .title { 
              font-size: 2.5em; 
              font-weight: bold; 
              background: linear-gradient(45deg, #667eea, #764ba2); 
              -webkit-background-clip: text; 
              -webkit-text-fill-color: transparent; 
              margin: 0; 
            }
            .emoji { 
              font-size: 2em; 
              margin: 10px 0; 
            }
            .content { 
              margin: 20px 0; 
            }
            .highlight { 
              background: linear-gradient(45deg, #667eea, #764ba2); 
              color: white; 
              padding: 20px; 
              border-radius: 15px; 
              margin: 20px 0; 
              text-align: center; 
            }
            .details { 
              background: #f8f9fa; 
              padding: 20px; 
              border-radius: 10px; 
              margin: 20px 0; 
            }
            .footer { 
              text-align: center; 
              margin-top: 30px; 
              color: #666; 
              font-size: 0.9em; 
            }
            .button {
              display: inline-block;
              background: linear-gradient(45deg, #667eea, #764ba2);
              color: white;
              padding: 15px 30px;
              text-decoration: none;
              border-radius: 25px;
              font-weight: bold;
              margin: 10px 0;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="emoji">🔥🎉🚀</div>
              <h1 class="title">YOU'RE IN!</h1>
              <p style="font-size: 1.2em; color: #667eea; font-weight: bold;">Welcome to Vibe Code Residency</p>
            </div>

            <div class="content">
              <p>Hey there, future Vibe Code legend! 👋</p>
              
              <p>We are <strong>SO PUMPED</strong> to have you join us for what's going to be the most incredible month of coding, community, and pure creative energy in Edge City, CA!</p>

              <div class="highlight">
                <h2 style="margin: 0; color: white;">🎯 You're officially locked in!</h2>
                <p style="margin: 10px 0 0 0; color: white;">Get ready for 30 days of magic ✨</p>
              </div>

              <div class="details">
                <h3>📋 Your Order Details:</h3>
                <p><strong>Order ID:</strong> ${orderId.slice(0, 8)}...</p>
                <p><strong>Amount Paid:</strong> $${(amount / 100).toFixed(2)}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Status:</strong> ✅ CONFIRMED & PAID</p>
              </div>

              <h3>🌟 What happens next?</h3>
              <ul style="line-height: 1.8;">
                <li><strong>🏠 Housing Details:</strong> We'll send housing options and logistics soon</li>
                <li><strong>📅 Schedule:</strong> Daily vibes schedule and event calendar coming up</li>
                <li><strong>👥 Community:</strong> You'll get access to our private community channels</li>
                <li><strong>🎪 Edge City Access:</strong> Tips and connections for exploring Edge City</li>
              </ul>

              <div class="highlight">
                <p style="margin: 0; font-size: 1.1em;">Get ready to code, connect, and create something incredible with the most amazing community of builders!</p>
              </div>

              <p>Questions? Excited? Want to share what you're planning to build? Hit reply to this email - we love hearing from our residents! 💬</p>

              <p style="font-size: 1.1em; font-weight: bold;">Welcome to the Vibe family! 🎉</p>
              
              <p>With love and excitement,<br>
              <strong>The Vibe Code Residency Team</strong></p>
            </div>

            <div class="footer">
              <p>Vibe Code Residency • Edge City, CA<br>
              Building the future, one line of code at a time 💻✨</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    console.log("Confirmation email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailId: emailResponse.data?.id }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (error: any) {
    console.error("Error sending confirmation email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);