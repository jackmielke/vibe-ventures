// SEO and metadata utilities for better sharing

export const updateMetaTag = (property: string, content: string) => {
  if (!content) return;
  
  let selector = '';
  if (property.startsWith('og:') || property.startsWith('twitter:')) {
    selector = `meta[property="${property}"]`;
  } else {
    selector = `meta[name="${property}"]`;
  }
  
  let metaTag = document.querySelector(selector) as HTMLMetaElement;
  
  if (!metaTag) {
    metaTag = document.createElement('meta');
    if (property.startsWith('og:') || property.startsWith('twitter:')) {
      metaTag.setAttribute('property', property);
    } else {
      metaTag.setAttribute('name', property);
    }
    document.head.appendChild(metaTag);
  }
  
  metaTag.setAttribute('content', content);
};

export const updatePageMetadata = ({
  title,
  description,
  image,
  url,
  type = 'website',
  siteName = 'Vibe Code Residency'
}: {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
  siteName?: string;
}) => {
  // Update page title
  document.title = title;

  // Update meta description
  updateMetaTag('description', description);

  // Update Open Graph tags
  updateMetaTag('og:title', title);
  updateMetaTag('og:description', description);
  updateMetaTag('og:type', type);
  updateMetaTag('og:site_name', siteName);
  
  if (image) {
    updateMetaTag('og:image', image);
  }
  
  if (url) {
    updateMetaTag('og:url', url);
  }

  // Update Twitter Card tags
  updateMetaTag('twitter:card', 'summary_large_image');
  updateMetaTag('twitter:title', title);
  updateMetaTag('twitter:description', description);
  
  if (image) {
    updateMetaTag('twitter:image', image);
  }
};

export const resetToDefaultMetadata = () => {
  const defaultTitle = 'Vibe Code Residency - San Martín de los Andes, Argentina';
  const defaultDescription = "A month-long co-living experience for builders, dreamers, and renegades exploring the edge of what's possible in Patagonia. October 18 - November 15, 2025.";
  const defaultImage = '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
  
  updatePageMetadata({
    title: defaultTitle,
    description: defaultDescription,
    image: defaultImage,
    url: window.location.origin
  });
};

export const createStructuredData = (data: any, scriptId: string) => {
  let structuredDataScript = document.querySelector(`#${scriptId}`) as HTMLScriptElement;
  
  if (!structuredDataScript) {
    structuredDataScript = document.createElement('script');
    structuredDataScript.id = scriptId;
    structuredDataScript.type = 'application/ld+json';
    document.head.appendChild(structuredDataScript);
  }
  
  structuredDataScript.textContent = JSON.stringify(data);
};

export const getDefaultEventImage = () => {
  // Return a default event image if none is provided
  return '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
};

export const truncateDescription = (text: string, maxLength: number = 155) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};