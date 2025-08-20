import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.53.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
)

interface EventData {
  id: string;
  title: string;
  description?: string;
  event_image_url?: string;
  event_start_time: string;
  event_type: string;
}

function generateEventMetaHTML(eventData: EventData, requestUrl: string): string {
  const title = `${eventData.title} - Vibe Code Residency`;
  const description = eventData.description 
    ? (eventData.description.length > 155 ? eventData.description.slice(0, 155) + '...' : eventData.description)
    : `Join us for ${eventData.title}. RSVP now for this ${eventData.event_type} event.`;
  const image = eventData.event_image_url || 'https://efdqqnubowgwsnwvlalp.supabase.co/storage/v1/object/public/event-images/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
  const eventUrl = `https://id-preview--9eff9206-8680-4eed-81bf-c182a702f7d6.lovable.app/events/${eventData.id}`;
  
  console.log('📝 Generating meta HTML for event:', {
    title,
    description,
    image,
    eventUrl,
    requestUrl
  });

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="event" />
    <meta property="og:url" content="${eventUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Vibe Code Residency" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${eventUrl}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    
    <!-- LinkedIn -->
    <meta property="linkedin:card" content="summary_large_image" />
    <meta property="linkedin:title" content="${title}" />
    <meta property="linkedin:description" content="${description}" />
    <meta property="linkedin:image" content="${image}" />
    
    <!-- Instant redirect for human users -->
    <script>
      // Only redirect if this is a human user (not a bot/crawler)
      if (navigator.userAgent && !navigator.userAgent.match(/(bot|crawler|spider|facebook|twitter|linkedin|whatsapp|telegram)/i)) {
        window.location.href = "${eventUrl}";
      }
    </script>
    <meta http-equiv="refresh" content="0; url=${eventUrl}">
  </head>
  <body>
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px;">
      <h1>${eventData.title}</h1>
      <p>${description}</p>
      <p><a href="${eventUrl}" style="color: #0066cc;">View Event Details →</a></p>
      <p style="color: #666; font-size: 14px;">If you're not redirected automatically, <a href="${eventUrl}">click here</a>.</p>
    </div>
  </body>
</html>`;
}

function generateDefaultMetaHTML(requestUrl: string): string {
  const defaultUrl = 'https://id-preview--9eff9206-8680-4eed-81bf-c182a702f7d6.lovable.app/';
  
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vibe Code Residency - San Martín de los Andes, Argentina</title>
    <meta name="description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia. October 18 - November 15, 2025." />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Vibe Code Residency - Patagonia" />
    <meta property="og:description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia." />
    <meta property="og:image" content="https://efdqqnubowgwsnwvlalp.supabase.co/storage/v1/object/public/event-images/31293827-9b11-4180-8725-9d8bf3bea6a1.png" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Vibe Code Residency - Patagonia" />
    <meta name="twitter:description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia." />
    <meta name="twitter:image" content="https://efdqqnubowgwsnwvlalp.supabase.co/storage/v1/object/public/event-images/31293827-9b11-4180-8725-9d8bf3bea6a1.png" />
    
    <script>
      if (navigator.userAgent && !navigator.userAgent.match(/(bot|crawler|spider|facebook|twitter|linkedin|whatsapp|telegram)/i)) {
        window.location.href = "${defaultUrl}";
      }
    </script>
    <meta http-equiv="refresh" content="0; url=${defaultUrl}">
  </head>
  <body>
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px;">
      <h1>Vibe Code Residency</h1>
      <p>A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia.</p>
      <p><a href="${defaultUrl}" style="color: #0066cc;">Visit Site →</a></p>
    </div>
  </body>
</html>`;
}

function isCrawler(userAgent: string): boolean {
  const crawlerPatterns = [
    'facebookexternalhit',
    'twitterbot',
    'linkedinbot',
    'whatsapp',
    'telegrambot',
    'slackbot',
    'discordbot',
    'googlebot',
    'bingbot',
    'crawler',
    'spider',
    'bot'
  ];
  
  const ua = userAgent.toLowerCase();
  return crawlerPatterns.some(pattern => ua.includes(pattern));
}

Deno.serve(async (req) => {
  console.log('🔍 Event meta request:', {
    url: req.url,
    method: req.method,
    userAgent: req.headers.get('user-agent')
  });

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const eventId = url.searchParams.get('eventId');
    const userAgent = req.headers.get('user-agent') || '';
    
    console.log('📊 Request details:', {
      eventId,
      userAgent,
      isCrawler: isCrawler(userAgent)
    });

    // If no eventId provided, return default meta
    if (!eventId) {
      console.log('❌ No eventId provided, returning default meta');
      return new Response(generateDefaultMetaHTML(req.url), {
        headers: {
          'Content-Type': 'text/html',
          'Cache-Control': 'no-cache'
        }
      });
    }

    // Fetch event data
    const { data: eventData, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', eventId)
      .eq('event_status', 'published')
      .eq('is_public', true)
      .single();

    console.log('📊 Database query result:', {
      eventData: eventData ? { id: eventData.id, title: eventData.title } : null,
      error: error?.message
    });

    if (error || !eventData) {
      console.log('❌ Event not found, returning default meta');
      return new Response(generateDefaultMetaHTML(req.url), {
        headers: {
          'Content-Type': 'text/html',
          'Cache-Control': 'no-cache'
        }
      });
    }

    // Generate and return event-specific meta HTML
    const metaHTML = generateEventMetaHTML(eventData, req.url);
    
    return new Response(metaHTML, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'public, max-age=300' // Cache for 5 minutes
      }
    });

  } catch (error) {
    console.error('❌ Error in event-meta function:', error);
    return new Response(generateDefaultMetaHTML(req.url), {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache'
      }
    });
  }
});