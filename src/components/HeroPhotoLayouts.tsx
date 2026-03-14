import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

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
  "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png",
];

export type PhotoLayoutMode = "cinematic" | "polaroids" | "columns" | "mosaic";

function useGalleryImages() {
  const [images, setImages] = useState<string[]>(defaultImages);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("gallery_photos")
        .select("image_url")
        .eq("community_id", COMMUNITY_ID)
        .eq("is_visible", true)
        .order("display_order", { ascending: true });
      if (data && data.length > 0) setImages(data.map((p) => p.image_url));
    };
    fetch();
  }, []);

  return images;
}

// ─── CINEMATIC FRAME ────────────────────────────────────────────────
// Horizontal photo strips at top and bottom of the hero, scrolling in opposite directions
function CinematicFrame({ images }: { images: string[] }) {
  const top = images.slice(0, Math.ceil(images.length / 2));
  const bottom = images.slice(Math.ceil(images.length / 2));
  const durTop = Math.max(25, top.length * 5);
  const durBottom = Math.max(30, bottom.length * 6);

  return (
    <>
      {/* Top strip */}
      <div className="absolute top-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div
          className="flex gap-3 h-full"
          style={{
            animation: `cinematic-scroll-left ${durTop}s linear infinite`,
            width: "max-content",
          }}
        >
          {[...top, ...top].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="h-full w-auto object-cover rounded-b-lg"
              loading="lazy"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div
          className="flex gap-3 h-full"
          style={{
            animation: `cinematic-scroll-right ${durBottom}s linear infinite`,
            width: "max-content",
          }}
        >
          {[...bottom, ...bottom].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="h-full w-auto object-cover rounded-t-lg"
              loading="lazy"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      <style>{`
        @keyframes cinematic-scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes cinematic-scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}

// ─── FLOATING POLAROIDS ─────────────────────────────────────────────
// Photos scattered at angles, floating gently
function FloatingPolaroids({ images }: { images: string[] }) {
  const positions = useMemo(() => {
    const placements = [
      { top: "5%", left: "3%", rotate: -12, scale: 0.9 },
      { top: "8%", right: "5%", rotate: 8, scale: 0.85 },
      { top: "55%", left: "2%", rotate: 6, scale: 0.8 },
      { top: "60%", right: "3%", rotate: -9, scale: 0.85 },
      { top: "25%", left: "8%", rotate: -4, scale: 0.75 },
      { top: "30%", right: "7%", rotate: 15, scale: 0.7 },
      { top: "75%", left: "10%", rotate: 10, scale: 0.75 },
      { top: "70%", right: "8%", rotate: -6, scale: 0.8 },
    ];
    return placements;
  }, []);

  return (
    <>
      {images.slice(0, positions.length).map((img, i) => {
        const pos = positions[i];
        return (
          <motion.div
            key={i}
            className="absolute z-0 pointer-events-none"
            style={{
              top: pos.top,
              left: (pos as any).left,
              right: (pos as any).right,
            }}
            initial={{ opacity: 0, scale: 0.6, rotate: pos.rotate }}
            animate={{
              opacity: 0.55,
              scale: pos.scale,
              rotate: pos.rotate,
              y: [0, -8, 0, 6, 0],
            }}
            transition={{
              opacity: { duration: 1, delay: i * 0.15 },
              scale: { duration: 1, delay: i * 0.15 },
              y: {
                duration: 6 + i * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <div className="bg-white p-2 shadow-2xl shadow-black/40 rotate-0">
              <img
                src={img}
                alt=""
                className="w-32 md:w-44 h-24 md:h-32 object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        );
      })}
    </>
  );
}

// ─── SIDE COLUMNS ───────────────────────────────────────────────────
// Vertical strips on left/right scrolling at different speeds
function SideColumns({ images }: { images: string[] }) {
  const left = images.slice(0, Math.ceil(images.length / 2));
  const right = images.slice(Math.ceil(images.length / 2));

  return (
    <>
      {/* Left column - scrolls up */}
      <div className="absolute top-0 left-0 w-36 md:w-52 h-full overflow-hidden z-0 opacity-50">
        <div
          className="flex flex-col gap-3"
          style={{
            animation: "side-scroll-up 35s linear infinite",
          }}
        >
          {[...left, ...left].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-40 md:h-52 object-cover rounded-r-lg"
              loading="lazy"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
      </div>

      {/* Right column - scrolls down */}
      <div className="absolute top-0 right-0 w-36 md:w-52 h-full overflow-hidden z-0 opacity-50">
        <div
          className="flex flex-col gap-3"
          style={{
            animation: "side-scroll-down 40s linear infinite",
          }}
        >
          {[...right, ...right].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-40 md:h-52 object-cover rounded-l-lg"
              loading="lazy"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-black/20 to-transparent" />
      </div>

      <style>{`
        @keyframes side-scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes side-scroll-down {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

// ─── FULL-BLEED MOSAIC ──────────────────────────────────────────────
// Grid of photos behind the hero with dark overlay
function FullBleedMosaic({ images }: { images: string[] }) {
  return (
    <div className="absolute inset-0 z-0">
      <div className="grid grid-cols-3 md:grid-cols-5 gap-1 h-full w-full">
        {images.slice(0, 10).map((img, i) => (
          <motion.div
            key={i}
            className="overflow-hidden relative"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: i * 0.1 }}
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-black/65" />
    </div>
  );
}

// ─── MAIN EXPORT ────────────────────────────────────────────────────
export function HeroPhotoLayout({ mode }: { mode: PhotoLayoutMode }) {
  const images = useGalleryImages();

  switch (mode) {
    case "cinematic":
      return <CinematicFrame images={images} />;
    case "polaroids":
      return <FloatingPolaroids images={images} />;
    case "columns":
      return <SideColumns images={images} />;
    case "mosaic":
      return <FullBleedMosaic images={images} />;
    default:
      return null;
  }
}
