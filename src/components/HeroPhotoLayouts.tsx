import { useState, useEffect, useMemo, useRef } from "react";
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

// ─── HOVER EFFECT TYPES ─────────────────────────────────────────────
type HoverEffect = "code" | "glitch" | "scale" | "tilt";
const hoverEffects: HoverEffect[] = ["code", "glitch", "scale", "tilt"];

// Captions for photos (fallbacks when DB doesn't have them)
const defaultCaptions = [
  "const vibes = await createCommunity();",
  "// building the future, together",
  "npx create-vibe-app --mode=irl",
  "git commit -m 'shipped from paradise'",
  "import { magic } from '@vibe/residency';",
  "sudo apt-get install good-vibes",
  "while(alive) { build(); connect(); }",
  "export default function Dream() { }",
];

// ─── CODE REVEAL POLAROID ───────────────────────────────────────────
function CodeRevealPolaroid({ img, caption }: { img: string; caption: string }) {
  const [hovered, setHovered] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!hovered) { setTypedText(""); return; }
    let i = 0;
    const interval = setInterval(() => {
      if (i <= caption.length) { setTypedText(caption.slice(0, i)); i++; }
      else clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [hovered, caption]);

  return (
    <div
      className="relative w-32 md:w-44 h-24 md:h-32 cursor-pointer"
      style={{ perspective: "600px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: hovered ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden">
          <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
        {/* Back - terminal */}
        <div
          className="absolute inset-0 backface-hidden bg-black flex flex-col justify-center p-3"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="flex gap-1.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="w-2 h-2 rounded-full bg-green-500" />
          </div>
          <p className="font-mono text-[10px] md:text-xs text-green-400 leading-relaxed break-all">
            <span className="text-green-600">$</span> {typedText}
            <span className="animate-pulse">▊</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── GLITCH POLAROID ────────────────────────────────────────────────
function GlitchPolaroid({ img, caption }: { img: string; caption: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative w-32 md:w-44 h-24 md:h-32 cursor-pointer overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={img}
        alt=""
        className="w-full h-full object-cover transition-all duration-300"
        loading="lazy"
        style={hovered ? {
          filter: "hue-rotate(90deg) saturate(2) contrast(1.5)",
          clipPath: "inset(0)",
        } : {}}
      />
      {/* Glitch lines */}
      {hovered && (
        <>
          <div className="absolute inset-0 mix-blend-screen opacity-60" style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,128,0.1) 2px, rgba(0,255,128,0.1) 4px)"
          }} />
          <motion.div
            className="absolute left-0 right-0 h-1 bg-cyan-400/40"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}
      {/* Caption */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 bg-black/80 px-2 py-1.5"
        initial={{ y: "100%" }}
        animate={{ y: hovered ? 0 : "100%" }}
        transition={{ duration: 0.25 }}
      >
        <p className="font-mono text-[9px] md:text-[10px] text-cyan-300 truncate">{caption}</p>
      </motion.div>
    </div>
  );
}

// ─── SCALE + SPOTLIGHT POLAROID ─────────────────────────────────────
function ScalePolaroid({
  img,
  caption,
  onHover,
  dimmed,
}: { img: string; caption: string; onHover: (h: boolean) => void; dimmed: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [typedCaption, setTypedCaption] = useState("");

  useEffect(() => {
    if (!hovered) { setTypedCaption(""); return; }
    let i = 0;
    const interval = setInterval(() => {
      if (i <= caption.length) { setTypedCaption(caption.slice(0, i)); i++; }
      else clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [hovered, caption]);

  return (
    <motion.div
      className="relative cursor-pointer"
      animate={{
        scale: hovered ? 1.5 : 1,
        zIndex: hovered ? 50 : 0,
        opacity: dimmed && !hovered ? 0.25 : 1,
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onMouseEnter={() => { setHovered(true); onHover(true); }}
      onMouseLeave={() => { setHovered(false); onHover(false); }}
    >
      <div className="w-32 md:w-44 h-24 md:h-32 overflow-hidden">
        <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      {hovered && (
        <motion.p
          className="absolute -bottom-5 left-0 right-0 text-center text-[9px] md:text-[10px] text-white/90 font-light italic"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {typedCaption}<span className="animate-pulse">|</span>
        </motion.p>
      )}
    </motion.div>
  );
}

// ─── 3D TILT POLAROID ───────────────────────────────────────────────
function TiltPolaroid({ img, caption }: { img: string; caption: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x: y, y: x });
  };

  return (
    <div
      ref={cardRef}
      className="relative cursor-pointer"
      style={{ perspective: "500px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="w-32 md:w-44 h-24 md:h-32 overflow-hidden"
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          boxShadow: hovered
            ? "0 0 20px rgba(255,255,255,0.25), 0 8px 32px rgba(0,0,0,0.4)"
            : "0 4px 12px rgba(0,0,0,0.3)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
      </motion.div>
      {hovered && (
        <motion.p
          className="absolute -bottom-6 left-1 right-1 text-[9px] md:text-[10px] text-white/80 italic text-center"
          style={{ fontFamily: "'Caveat', cursive" }}
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {caption}
        </motion.p>
      )}
    </div>
  );
}

// ─── FLOATING POLAROIDS ─────────────────────────────────────────────
// Photos scattered at angles, floating gently — each with a unique hover effect
function FloatingPolaroids({ images }: { images: string[] }) {
  const [anySpotlight, setAnySpotlight] = useState(false);

  const positions = useMemo(() => [
    { top: "5%", left: "3%", rotate: -12, scale: 0.9 },
    { top: "8%", right: "5%", rotate: 8, scale: 0.85 },
    { top: "55%", left: "2%", rotate: 6, scale: 0.8 },
    { top: "60%", right: "3%", rotate: -9, scale: 0.85 },
    { top: "25%", left: "8%", rotate: -4, scale: 0.75 },
    { top: "30%", right: "7%", rotate: 15, scale: 0.7 },
    { top: "75%", left: "10%", rotate: 10, scale: 0.75 },
    { top: "70%", right: "8%", rotate: -6, scale: 0.8 },
  ], []);

  const renderPolaroidContent = (img: string, i: number, effect: HoverEffect) => {
    const caption = defaultCaptions[i % defaultCaptions.length];
    switch (effect) {
      case "code":
        return <CodeRevealPolaroid img={img} caption={caption} />;
      case "glitch":
        return <GlitchPolaroid img={img} caption={caption} />;
      case "scale":
        return (
          <ScalePolaroid
            img={img}
            caption={caption}
            onHover={setAnySpotlight}
            dimmed={anySpotlight}
          />
        );
      case "tilt":
        return <TiltPolaroid img={img} caption={caption} />;
    }
  };

  return (
    <>
      <style>{`
        .backface-hidden { -webkit-backface-visibility: hidden; backface-visibility: hidden; }
      `}</style>
      {images.slice(0, positions.length).map((img, i) => {
        const pos = positions[i];
        const effect = hoverEffects[i % hoverEffects.length];
        return (
          <motion.div
            key={i}
            className="absolute z-10"
            style={{
              top: pos.top,
              left: (pos as any).left,
              right: (pos as any).right,
            }}
            initial={{ opacity: 0, scale: 0.6, rotate: pos.rotate }}
            animate={{
              opacity: 0.75,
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
            <div className="bg-white p-2 shadow-2xl shadow-black/40">
              {renderPolaroidContent(img, i, effect)}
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
