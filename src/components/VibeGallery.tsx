import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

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
}

export function VibeGallery({ images: propImages }: VibeGalleryProps) {
  const images = propImages || defaultImages;
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  // Preload images for better performance - prioritize first image
  useEffect(() => {
    // Load first image immediately
    const firstImg = new Image();
    firstImg.onload = () => {
      setLoadedImages(prev => new Set(prev).add(images[0]));
    };
    firstImg.src = images[0];
    
    // Load remaining images
    images.slice(1).forEach((src) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(src));
      };
      img.src = src;
    });
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setIsAutoScrolling(false);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setTimeout(() => setIsAutoScrolling(true), 2000); // Resume auto-scroll after 2s
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setTimeout(() => setIsAutoScrolling(true), 2000);
  };

  const ImageComponent = ({ image, index, keyPrefix = "" }: { image: string; index: number; keyPrefix?: string }) => (
    <div
      key={`${keyPrefix}${index}`}
      className="flex-shrink-0 h-64 relative overflow-hidden rounded-lg border border-border/20 hover:border-primary/30 transition-colors duration-300"
    >
      {!loadedImages.has(image) ? (
        <Skeleton className="h-full w-64" />
      ) : (
        <img
          src={image}
          alt={`Residency vibe ${index + 1}`}
          className="h-full w-auto object-cover select-none"
          loading={index < 3 ? "eager" : "lazy"}
          draggable={false}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </div>
  );

  return (
    <section className="relative py-12 bg-background/50 border-y border-border/20">
      <div 
        ref={containerRef}
        className="overflow-x-auto overflow-y-hidden scrollbar-hide cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        style={{ 
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        <motion.div
          ref={scrollRef}
          className="flex gap-4 px-4"
          animate={isAutoScrolling ? {
            x: [0, -50 * images.length]
          } : {}}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {/* First set of images */}
          {images.map((image, index) => (
            <ImageComponent image={image} index={index} key={index} />
          ))}
          {/* Duplicate set for seamless loop */}
          {images.map((image, index) => (
            <ImageComponent image={image} index={index} keyPrefix="duplicate-" key={`duplicate-${index}`} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}