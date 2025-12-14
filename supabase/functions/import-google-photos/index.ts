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

    // Follow redirects to get the actual album URL
    let finalUrl = albumUrl;
    
    // If it's a shortened URL, we need to follow redirects
    if (albumUrl.includes('photos.app.goo.gl') || albumUrl.includes('photos.google.com/share')) {
      const redirectResponse = await fetch(albumUrl, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      });
      finalUrl = redirectResponse.url;
      console.log('Resolved URL:', finalUrl);
    }

    // Fetch the album page
    const response = await fetch(finalUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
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
    
    // Log a snippet for debugging
    const lh3Index = html.indexOf('lh3.googleusercontent.com');
    console.log('lh3 found at index:', lh3Index);
    if (lh3Index > 0) {
      console.log('Context around lh3:', html.substring(Math.max(0, lh3Index - 50), lh3Index + 100));
    }

    const imageUrls: string[] = [];
    
    // Pattern 1: Look for image URLs in the embedded data/script tags
    // Google Photos embeds data in AF_initDataCallback calls
    const afDataPattern = /AF_initDataCallback\(\{[^}]*data:(\[[\s\S]*?\])\s*\}\)/g;
    let afMatch;
    while ((afMatch = afDataPattern.exec(html)) !== null) {
      const dataStr = afMatch[1];
      // Extract lh3 URLs from the data
      const urlPattern = /https:\/\/lh3\.googleusercontent\.com\/[a-zA-Z0-9_\-\/=]+/g;
      const urls = dataStr.match(urlPattern) || [];
      for (const url of urls) {
        if (!imageUrls.includes(url)) {
          imageUrls.push(url);
        }
      }
    }

    // Pattern 2: Look for URLs in escaped JSON format
    const escapedUrlPattern = /https:\\u002F\\u002Flh3\.googleusercontent\.com\\u002F[^"\\]+/g;
    const escapedMatches = html.match(escapedUrlPattern) || [];
    for (const match of escapedMatches) {
      try {
        // Decode Unicode escapes
        const decoded = match
          .replace(/\\u002F/g, '/')
          .replace(/\\u003D/g, '=');
        if (!imageUrls.includes(decoded)) {
          imageUrls.push(decoded);
        }
      } catch {
        // Skip invalid
      }
    }

    // Pattern 3: Look for URLs with double-encoded slashes
    const doubleEncodedPattern = new RegExp('https:\\\\\\\\/?\\\\/?lh3\\.googleusercontent\\.com\\\\/[^"\'\\s\\\\]+', 'g');
    const doubleMatches = html.match(doubleEncodedPattern) || [];
    for (const match of doubleMatches) {
      const cleaned = match.replace(/\\/g, '');
      if (!imageUrls.includes(cleaned)) {
        imageUrls.push(cleaned);
      }
    }

    // Pattern 4: Look for standard URLs
    const standardPattern = /https:\/\/lh3\.googleusercontent\.com\/[a-zA-Z0-9_\-\/=]+(?:\?[a-zA-Z0-9_\-=&]+)?/g;
    const standardMatches = html.match(standardPattern) || [];
    for (const match of standardMatches) {
      if (!imageUrls.includes(match)) {
        imageUrls.push(match);
      }
    }

    // Pattern 5: Look in script tags for data arrays containing image info
    const scriptPattern = /<script[^>]*>[\s\S]*?<\/script>/g;
    let scriptMatch;
    while ((scriptMatch = scriptPattern.exec(html)) !== null) {
      const scriptContent = scriptMatch[0];
      if (scriptContent.includes('lh3.googleusercontent.com')) {
        // Extract URLs from this script
        const innerUrls = scriptContent.match(/https:\/\/lh3\.googleusercontent\.com\/[^"'\s,\]]+/g) || [];
        for (const url of innerUrls) {
          const clean = url.replace(/\\"/g, '').replace(/\\u003d/gi, '=').replace(/\\/g, '');
          if (!imageUrls.includes(clean)) {
            imageUrls.push(clean);
          }
        }
      }
    }

    console.log(`Found ${imageUrls.length} raw URLs before filtering`);

    // Filter and clean URLs
    const cleanedUrls = imageUrls
      .map(url => {
        // Remove any trailing characters that aren't part of the URL
        let clean = url.split(/["\s,\]]/)[0];
        // Remove size parameters to get full size
        clean = clean.replace(/=w\d+(-h\d+)?(-[a-zA-Z0-9]+)*/g, '');
        clean = clean.replace(/=s\d+(-[a-zA-Z0-9]+)*/g, '');
        // Add size parameter for high quality
        if (!clean.includes('=')) {
          clean += '=w2048';
        }
        return clean;
      })
      .filter(url => {
        // Filter out very short URLs (likely malformed)
        return url.length > 50;
      })
      .filter((url, index, self) => self.indexOf(url) === index) // Dedupe
      .slice(0, 200); // Limit

    console.log(`Found ${cleanedUrls.length} unique image URLs after cleaning`);

    if (cleanedUrls.length === 0) {
      // Check if the page requires authentication
      const requiresAuth = html.includes('accounts.google.com') || 
                          html.includes('Sign in') ||
                          html.includes('sign-in');
      
      return new Response(
        JSON.stringify({ 
          error: requiresAuth 
            ? 'This album requires authentication. Please make sure it is set to "Anyone with the link" can view.'
            : 'No images found. The album may be empty or not publicly accessible.',
          debug: {
            htmlLength: html.length,
            containsLh3: html.includes('lh3.googleusercontent.com'),
            finalUrl: finalUrl,
            requiresAuth,
          }
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        imageUrls: cleanedUrls,
        count: cleanedUrls.length 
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
