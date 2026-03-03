import { useRef, useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";

const COMMUNITY_ID = '4202857f-13fd-4407-8906-3f8ffe63e510';

const defaultImages = [
  "/lovable-uploads/59934c7a-2e16-4fcc-bda0-c3a1348521c2.png",
  "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
  "/lovable-uploads/cbaf6f78-adba-4b18-8e17-0b62e1d246cd.png", 
  "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
  "/lovable-uploads/e361aa7a-8898-4f77-a67d-d9f29fb49e3e.png",
  "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
  "/lovable-uploads/7042c74f-f707-4ee9-a48a-161e0749a322.png",
  "/lovable-uploads/b3fd14b9-9c33-4d53-8489-e3ecb3a21acd.png",
  "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
  "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png"
];

interface VibeGalleryProps {
  images?: string[];
  residency?: string;
  tag?: string;
}

// Optimized image component with loading state
const GalleryImage = ({ 
  src, 
  index,
  priority = false 
}: { 
  src: string; 
  index: number;
  priority?: boolean;
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex-shrink-0 h-64 relative overflow-hidden rounded-lg border border-border/20">
      {!loaded && (
        <Skeleton className="absolute inset-0 w-64 h-full" />
      )}
      <img
        src={src}
        alt={`Residency vibe ${index + 1}`}
        className={`h-full w-auto object-cover select-none transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export function VibeGallery({ images: propImages, residency, tag }: VibeGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dbImages, setDbImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // Fetch gallery photos from database
  useEffect(() => {
    const fetchGalleryPhotos = async () => {
      try {
        let query = supabase
          .from('gallery_photos')
          .select('image_url')
          .eq('community_id', COMMUNITY_ID)
          .eq('is_visible', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: false });

        if (residency) {
          query = query.eq('residency_name', residency);
        }

        if (tag) {
          query = query.contains('tags', [tag]);
        }

        const { data, error } = await query;

        if (error) {
          console.error('Error fetching gallery photos:', error);
          setDbImages([]);
        } else if (data && data.length > 0) {
          setDbImages(data.map(photo => photo.image_url));
        } else {
          setDbImages([]);
        }
      } catch (error) {
        console.error('Error fetching gallery photos:', error);
        setDbImages([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGalleryPhotos();
  }, [residency, tag]);

  // Use database images if available, otherwise fall back to prop images or defaults
  const images = propImages || (dbImages.length > 0 ? dbImages : defaultImages);

  // Calculate animation duration based on number of images (more images = slower)
  const animationDuration = Math.max(30, images.length * 4);

  if (isLoading) {
    return (
      <section className="relative py-12">
        <div className="flex gap-4 px-4 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="flex-shrink-0 h-64 w-64 rounded-lg" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-12 overflow-hidden">
      {/* CSS-based infinite scroll - much more performant than JS animation */}
      <div 
        ref={containerRef}
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div 
          className="flex gap-4 px-4"
          style={{
            animation: `scroll ${animationDuration}s linear infinite`,
            animationPlayState: isPaused ? 'paused' : 'running',
            width: 'max-content',
          }}
        >
          {/* First set of images */}
          {images.map((image, index) => (
            <GalleryImage 
              key={`first-${index}`}
              src={image} 
              index={index} 
              priority={index < 4}
            />
          ))}
          {/* Duplicate set for seamless loop */}
          {images.map((image, index) => (
            <GalleryImage 
              key={`second-${index}`}
              src={image} 
              index={index} 
            />
          ))}
        </div>
      </div>
      
      {/* CSS keyframes for smooth scrolling */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
