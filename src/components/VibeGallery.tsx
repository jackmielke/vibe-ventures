import { useRef } from "react";
import { motion } from "framer-motion";

const images = [
  "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
  "/lovable-uploads/59934c7a-2e16-4fcc-bda0-c3a1348521c2.png",
  "/lovable-uploads/cbaf6f78-adba-4b18-8e17-0b62e1d246cd.png", 
  "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
  "/lovable-uploads/e361aa7a-8898-4f77-a67d-d9f29fb49e3e.png",
  "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
  "/lovable-uploads/7042c74f-f707-4ee9-a48a-161e0749a322.png",
  "/lovable-uploads/b3fd14b9-9c33-4d53-8489-e3ecb3a21acd.png",
  "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
  "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png"
];

export function VibeGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative py-12 bg-background/50 border-y border-border/20">
      <div className="overflow-hidden">
        <motion.div
          ref={scrollRef}
          className="flex gap-4 px-4"
          animate={{
            x: [0, -50 * images.length]
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {/* First set of images */}
          {images.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 h-64 relative overflow-hidden rounded-lg border border-border/20 hover:border-primary/30 transition-colors duration-300"
            >
              <img
                src={image}
                alt={`Residency vibe ${index + 1}`}
                className="h-full w-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {images.map((image, index) => (
            <div
              key={`duplicate-${index}`}
              className="flex-shrink-0 h-64 relative overflow-hidden rounded-lg border border-border/20 hover:border-primary/30 transition-colors duration-300"
            >
              <img
                src={image}
                alt={`Residency vibe ${index + 1}`}
                className="h-full w-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}