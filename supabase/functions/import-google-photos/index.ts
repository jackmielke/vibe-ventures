import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { albumUrl } = await req.json();
    
    if (!albumUrl) {
      return new Response(
        JSON.stringify({ error: 'Album URL is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Fetching Google Photos album:', albumUrl);

    // Fetch the album page
    const response = await fetch(albumUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
    });

    if (!response.ok) {
      console.error('Failed to fetch album:', response.status, response.statusText);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch album. Make sure it is a shared/public album.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const html = await response.text();
    console.log('Fetched HTML length:', html.length);

    // Extract image URLs from the Google Photos HTML
    // Google Photos embeds image data in various ways - we'll try multiple patterns
    const imageUrls: string[] = [];
    
    // Pattern 1: Look for lh3.googleusercontent.com URLs with image parameters
    const lh3Pattern = /https:\/\/lh3\.googleusercontent\.com\/[a-zA-Z0-9_\-\/]+(?:=w\d+(?:-h\d+)?(?:-[a-zA-Z0-9]+)*)?/g;
    const lh3Matches = html.match(lh3Pattern) || [];
    
    // Pattern 2: Look for photo URLs in JSON-like structures
    const jsonPattern = /"(https:\/\/lh3\.googleusercontent\.com\/[^"]+)"/g;
    let jsonMatch;
    while ((jsonMatch = jsonPattern.exec(html)) !== null) {
      if (jsonMatch[1]) {
        imageUrls.push(jsonMatch[1]);
      }
    }
    
    // Add lh3 matches
    for (const url of lh3Matches) {
      if (!imageUrls.includes(url)) {
        imageUrls.push(url);
      }
    }

    // Pattern 3: Look for encoded URLs
    const encodedPattern = /\\u003d(https?[^"\\]+)/g;
    let encodedMatch;
    while ((encodedMatch = encodedPattern.exec(html)) !== null) {
      try {
        const decoded = decodeURIComponent(encodedMatch[1].replace(/\\u003d/g, '='));
        if (decoded.includes('lh3.googleusercontent.com') && !imageUrls.includes(decoded)) {
          imageUrls.push(decoded);
        }
      } catch {
        // Skip invalid URLs
      }
    }

    // Filter out thumbnails and get full-size URLs
    const fullSizeUrls = imageUrls
      .filter((url, index, self) => self.indexOf(url) === index) // Dedupe
      .filter(url => !url.includes('/s32') && !url.includes('/s48') && !url.includes('/s64')) // Skip tiny thumbs
      .map(url => {
        // Modify URL to get higher resolution
        // Remove size parameters and add larger ones
        let cleanUrl = url.replace(/=w\d+(-h\d+)?(-[a-zA-Z0-9]+)*/g, '');
        // Add parameter for larger image
        if (!cleanUrl.includes('=')) {
          cleanUrl += '=w2048';
        }
        return cleanUrl;
      })
      .slice(0, 100); // Limit to 100 images

    console.log(`Found ${fullSizeUrls.length} unique image URLs`);

    if (fullSizeUrls.length === 0) {
      return new Response(
        JSON.stringify({ 
          error: 'No images found. Make sure this is a valid shared Google Photos album URL.',
          debug: {
            htmlLength: html.length,
            containsLh3: html.includes('lh3.googleusercontent.com'),
          }
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        imageUrls: fullSizeUrls,
        count: fullSizeUrls.length 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error processing album:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to process album' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
