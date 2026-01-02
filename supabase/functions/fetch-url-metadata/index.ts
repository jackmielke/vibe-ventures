import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url } = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Normalize URL - add https:// if no protocol is present
    let normalizedUrl = url.trim();
    if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://')) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    // Validate URL format
    try {
      new URL(normalizedUrl);
    } catch (e) {
      return new Response(
        JSON.stringify({ 
          error: 'Invalid URL format',
          title: '',
          description: '',
          image_url: '',
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('🔍 Fetching metadata for URL:', normalizedUrl);

    // Fetch the URL
    const response = await fetch(normalizedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; MetadataBot/1.0)',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();

    // Extract metadata using regex
    const getMetaContent = (property: string): string | null => {
      const patterns = [
        new RegExp(`<meta\\s+property=["']${property}["']\\s+content=["']([^"']+)["']`, 'i'),
        new RegExp(`<meta\\s+content=["']([^"']+)["']\\s+property=["']${property}["']`, 'i'),
        new RegExp(`<meta\\s+name=["']${property}["']\\s+content=["']([^"']+)["']`, 'i'),
        new RegExp(`<meta\\s+content=["']([^"']+)["']\\s+name=["']${property}["']`, 'i'),
      ];

      for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match && match[1]) {
          return match[1];
        }
      }
      return null;
    };

    // Try to extract title
    let title = getMetaContent('og:title') 
      || getMetaContent('twitter:title')
      || html.match(/<title>([^<]+)<\/title>/i)?.[1]
      || '';

    // Try to extract description
    let description = getMetaContent('og:description')
      || getMetaContent('twitter:description')
      || getMetaContent('description')
      || '';

    // Try to extract image
    let image_url = getMetaContent('og:image')
      || getMetaContent('twitter:image')
      || '';

    // Clean up the data
    title = title.trim();
    description = description.trim();
    image_url = image_url.trim();

    // Make image URL absolute if it's relative
    if (image_url && !image_url.startsWith('http')) {
      const urlObj = new URL(normalizedUrl);
      if (image_url.startsWith('//')) {
        image_url = `${urlObj.protocol}${image_url}`;
      } else if (image_url.startsWith('/')) {
        image_url = `${urlObj.protocol}//${urlObj.host}${image_url}`;
      } else {
        image_url = `${urlObj.protocol}//${urlObj.host}/${image_url}`;
      }
    }

    console.log('✅ Extracted metadata:', { title, description, image_url });

    return new Response(
      JSON.stringify({
        title,
        description,
        image_url,
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error: unknown) {
    console.error('❌ Error fetching metadata:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ 
        error: message,
        title: '',
        description: '',
        image_url: '',
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
