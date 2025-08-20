// Meta tag generation utilities for social sharing
import { supabase } from '@/integrations/supabase/client';

export const generateEventMetaHTML = async (eventId: string) => {
  try {
    const { data: eventData, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', eventId)
      .eq('event_status', 'published')
      .eq('is_public', true)
      .single();

    if (error || !eventData) {
      return generateDefaultMetaHTML();
    }

    const title = `${eventData.title} - Vibe Code Residency`;
    const description = eventData.description 
      ? (eventData.description.length > 155 ? eventData.description.slice(0, 155) + '...' : eventData.description)
      : `Join us for ${eventData.title}. RSVP now for this ${eventData.event_type} event.`;
    const image = eventData.event_image_url || '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
    const url = `${window.location.origin}/events/${eventData.id}`;

    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="event" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Vibe Code Residency" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${url}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    
    <!-- Redirect to the actual app -->
    <script>
      window.location.href = "${url}";
    </script>
    <meta http-equiv="refresh" content="0; url=${url}">
  </head>
  <body>
    <p>Redirecting to <a href="${url}">${title}</a></p>
  </body>
</html>`;
  } catch (error) {
    console.error('Error generating event meta HTML:', error);
    return generateDefaultMetaHTML();
  }
};

const generateDefaultMetaHTML = () => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vibe Code Residency - San Martín de los Andes, Argentina</title>
    <meta name="description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia." />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Vibe Code Residency - Patagonia" />
    <meta property="og:description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia." />
    <meta property="og:image" content="/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Vibe Code Residency - Patagonia" />
    <meta name="twitter:description" content="A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia." />
    <meta name="twitter:image" content="/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png" />
    
    <script>
      window.location.href = "/";
    </script>
  </head>
  <body>
    <p>Redirecting to Vibe Code Residency...</p>
  </body>
</html>`;
};