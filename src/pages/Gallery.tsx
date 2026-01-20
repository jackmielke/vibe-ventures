import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";
import PublicNav from "@/components/PublicNav";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface GalleryPhoto {
  id: string;
  image_url: string;
  title: string | null;
  description: string | null;
  residency_name: string | null;
  tags: string[] | null;
  created_at: string;
  is_visible: boolean;
}

// Progressive image component with loading state
const GalleryImage = ({ 
  src, 
  alt, 
  className,
  priority = false 
}: { 
  src: string; 
  alt: string; 
  className?: string;
  priority?: boolean;
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full h-full bg-white/5">
      {!loaded && !error && (
        <div className="absolute inset-0 bg-white/5 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/5 text-white/40 text-sm">
          Failed to load
        </div>
      )}
    </div>
  );
};

const Gallery = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("gallery_photos")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .eq("is_visible", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error("Error fetching photos:", error);
    } finally {
      setLoading(false);
    }
  };

  const isVideoFile = (url: string) => {
    const videoExtensions = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];
    return videoExtensions.some(ext => url.toLowerCase().includes(ext));
  };

  const currentIndex = selectedPhoto ? photos.findIndex(p => p.id === selectedPhoto.id) : -1;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelectedPhoto(photos[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (currentIndex < photos.length - 1) {
      setSelectedPhoto(photos[currentIndex + 1]);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, currentIndex, photos]);

  return (
    <div className="min-h-screen bg-black text-white">
      <StarCursorTrail />
      <PublicNav title="Gallery" />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Residency Moments
          </motion.h1>
          <motion.p 
            className="text-xl text-white/70 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Explore photos and visions from our community residencies around the world.
          </motion.p>
        </div>
      </section>


      {/* Gallery Grid */}
      <section className="pb-24 px-0 md:px-6">
        <div className="md:container md:mx-auto">
          {loading ? (
            <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-1 md:gap-4">
              {[...Array(12)].map((_, i) => (
                <Skeleton key={i} className="aspect-square bg-white/10" />
              ))}
            </div>
          ) : photos.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No photos yet for this residency.</p>
              <p className="text-white/40 mt-2">Photos added via Vibe Hub will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-1 md:gap-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  className="relative aspect-square overflow-hidden border border-white/20 hover:border-white/60 transition-all cursor-pointer group"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: Math.min(index * 0.02, 0.3) }}
                  onClick={() => setSelectedPhoto(photo)}
                >
                  {isVideoFile(photo.image_url) ? (
                    <video
                      src={photo.image_url}
                      className="w-full h-full object-cover"
                      muted
                      preload="metadata"
                    />
                  ) : (
                    <GalleryImage
                      src={photo.image_url}
                      alt={photo.title || "Gallery photo"}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      priority={index < 8}
                    />
                  )}
                  {/* Caption overlay - shows on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    {photo.description && (
                      <motion.p 
                        className="p-3 text-sm text-white/90 font-light leading-relaxed line-clamp-3"
                        initial={{ y: 10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        "{photo.description}"
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 text-white hover:text-accent transition-colors z-10"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Previous button */}
            {currentIndex > 0 && (
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white hover:text-accent transition-colors z-20 bg-black/70 rounded-full hover:bg-black/90"
                onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
            )}

            {/* Next button */}
            {currentIndex < photos.length - 1 && (
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white hover:text-accent transition-colors z-20 bg-black/70 rounded-full hover:bg-black/90"
                onClick={(e) => { e.stopPropagation(); goToNext(); }}
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            )}
            
            <motion.div
              className="max-w-5xl max-h-[90vh] relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {isVideoFile(selectedPhoto.image_url) ? (
                <video
                  src={selectedPhoto.image_url}
                  className="max-w-full max-h-[80vh] rounded-lg"
                  controls
                  autoPlay
                />
              ) : (
                <img
                  src={selectedPhoto.image_url}
                  alt={selectedPhoto.title || "Gallery photo"}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
              )}
              
              {selectedPhoto.description && (
                <p className="mt-4 text-center text-white/80 text-lg font-light italic max-w-2xl mx-auto">
                  "{selectedPhoto.description}"
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
