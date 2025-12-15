import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, X, Filter } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";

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

const RESIDENCIES = [
  { value: "all", label: "All Residencies" },
  { value: "patagonia", label: "Patagonia" },
  { value: "thailand", label: "Thailand" },
  { value: "san-francisco", label: "San Francisco" },
];

const Gallery = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [selectedResidency, setSelectedResidency] = useState("all");

  useEffect(() => {
    fetchPhotos();
  }, [selectedResidency]);

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("gallery_photos")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .eq("is_visible", true)
        .order("created_at", { ascending: false });

      if (selectedResidency !== "all") {
        query = query.eq("residency_name", selectedResidency);
      }

      const { data, error } = await query;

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

  return (
    <div className="min-h-screen bg-black text-white">
      <StarCursorTrail />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b-4 border-white">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-white hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-bold uppercase tracking-wide">Back</span>
          </Link>
          <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight">
            Gallery
          </h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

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
            Explore photos and videos from our community residencies around the world.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 px-6">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <Filter className="w-5 h-5 text-white/60" />
            {RESIDENCIES.map((residency) => (
              <button
                key={residency.value}
                onClick={() => setSelectedResidency(residency.value)}
                className={`px-4 py-2 font-bold uppercase text-sm tracking-wide border-2 transition-all ${
                  selectedResidency === residency.value
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-white border-white/30 hover:border-white"
                }`}
              >
                {residency.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 px-6">
        <div className="container mx-auto">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(12)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg bg-white/10" />
              ))}
            </div>
          ) : photos.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No photos yet for this residency.</p>
              <p className="text-white/40 mt-2">Photos added via Vibe Hub will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  className="relative aspect-square overflow-hidden rounded-lg border-2 border-white/20 hover:border-white/60 transition-all cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedPhoto(photo)}
                >
                  {isVideoFile(photo.image_url) ? (
                    <video
                      src={photo.image_url}
                      className="w-full h-full object-cover"
                      muted
                    />
                  ) : (
                    <img
                      src={photo.image_url}
                      alt={photo.title || "Gallery photo"}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {photo.residency_name && (
                    <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge variant="secondary" className="bg-white/90 text-black text-xs">
                        {photo.residency_name}
                      </Badge>
                    </div>
                  )}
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
              className="absolute top-4 right-4 p-2 text-white hover:text-accent transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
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
              
              {(selectedPhoto.title || selectedPhoto.description) && (
                <div className="mt-4 text-center">
                  {selectedPhoto.title && (
                    <h3 className="text-xl font-bold text-white">{selectedPhoto.title}</h3>
                  )}
                  {selectedPhoto.description && (
                    <p className="text-white/70 mt-1">{selectedPhoto.description}</p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
