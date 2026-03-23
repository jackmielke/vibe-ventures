import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { createPortal } from "react-dom";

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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchImages = async () => {
      const { data } = await supabase
        .from("gallery_photos")
        .select("image_url")
        .eq("community_id", COMMUNITY_ID)
        .eq("is_visible", true)
        .order("display_order", { ascending: true });
      if (!cancelled && data && data.length > 0) {
        setImages(data.map((p) => p.image_url));
      }
      if (!cancelled) setLoaded(true);
    };
    fetchImages();
    return () => { cancelled = true; };
  }, []);

  return { images, loaded };
}

// ─── CINEMATIC FRAME ────────────────────────────────────────────────
function CinematicFrame({ images }: { images: string[] }) {
  const top = images.slice(0, Math.ceil(images.length / 2));
  const bottom = images.slice(Math.ceil(images.length / 2));
  const durTop = Math.max(25, top.length * 5);
  const durBottom = Math.max(30, bottom.length * 6);

  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div className="flex gap-3 h-full" style={{ animation: `cinematic-scroll-left ${durTop}s linear infinite`, width: "max-content" }}>
          {[...top, ...top].map((img, i) => (
            <img key={i} src={img} alt="" className="h-full w-auto object-cover rounded-b-lg" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div className="flex gap-3 h-full" style={{ animation: `cinematic-scroll-right ${durBottom}s linear infinite`, width: "max-content" }}>
          {[...bottom, ...bottom].map((img, i) => (
            <img key={i} src={img} alt="" className="h-full w-auto object-cover rounded-t-lg" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>
      <style>{`
        @keyframes cinematic-scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes cinematic-scroll-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
      `}</style>
    </>
  );
}

// ─── HOVER EFFECT TYPES ─────────────────────────────────────────────
type HoverEffect = "code" | "glitch" | "scale" | "tilt";
const hoverEffects: HoverEffect[] = ["code", "glitch", "scale", "tilt"];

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

// ─── CLICK OVERLAY PORTAL ───────────────────────────────────────────
function ClickOverlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {children}
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

// ─── SVG GLASS FILTER ───────────────────────────────────────────────
function LiquidGlassFilter() {
  return (
    <svg style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id="hero-glass-distortion" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.02" numOctaves="2" seed="5" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="4" result="softMap" />
          <feSpecularLighting in="softMap" surfaceScale="4" specularConstant="0.8" specularExponent="80" lightingColor="white" result="specLight">
            <fePointLight x="-150" y="-150" z="250" />
          </feSpecularLighting>
          <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
          <feDisplacementMap in="SourceGraphic" in2="softMap" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

// ─── LIQUID GLASS LIGHTBOX (Code click) ─────────────────────────────
function MatrixTakeover({ img, onClose }: { img: string; onClose: () => void }) {
  return (
    <ClickOverlay onClose={onClose}>
      <LiquidGlassFilter />
      <motion.div
        className="absolute inset-0"
        style={{ backdropFilter: "blur(40px) saturate(1.8)", WebkitBackdropFilter: "blur(40px) saturate(1.8)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <motion.div
        className="relative z-10"
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 180, delay: 0.1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative rounded-3xl overflow-hidden" style={{ width: "min(85vw, 560px)" }}>
          <div className="absolute inset-0 z-0 rounded-3xl overflow-hidden"
            style={{ backdropFilter: "blur(3px)", filter: "url(#hero-glass-distortion)", isolation: "isolate" }} />
          <div className="absolute inset-0 z-10 rounded-3xl" style={{ background: "rgba(255,255,255,0.18)" }} />
          <div className="absolute inset-0 z-20 rounded-3xl overflow-hidden"
            style={{ boxShadow: "inset 2px 2px 1px 0 rgba(255,255,255,0.5), inset -1px -1px 1px 1px rgba(255,255,255,0.4), 0 8px 32px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.1)" }} />
          <div className="relative z-30 p-4">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src={img} alt="" className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <p className="text-white/90 text-sm font-medium tracking-wide">Vibe Residency</p>
              <div className="flex gap-1.5">
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-white/80 text-xs">♡</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-white/80 text-xs">↗</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </ClickOverlay>
  );
}

// ─── LIQUID GLASS SHATTER (Glitch click) ────────────────────────────
function ShatterTakeover({ img, onClose }: { img: string; onClose: () => void }) {
  const fragments = useMemo(() => {
    const frags: { x: number; y: number; w: number; h: number; dx: number; dy: number; rot: number }[] = [];
    const cols = 4, rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        frags.push({
          x: (c / cols) * 100, y: (r / rows) * 100,
          w: 100 / cols, h: 100 / rows,
          dx: (Math.random() - 0.5) * 120,
          dy: (Math.random() - 0.5) * 120,
          rot: (Math.random() - 0.5) * 45,
        });
      }
    }
    return frags;
  }, []);

  const [assembled, setAssembled] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAssembled(true), 400); return () => clearTimeout(t); }, []);

  return (
    <ClickOverlay onClose={onClose}>
      <LiquidGlassFilter />
      <motion.div className="absolute inset-0" style={{ backdropFilter: "blur(50px) saturate(2)", WebkitBackdropFilter: "blur(50px) saturate(2)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative w-[70vw] max-w-[500px] aspect-[4/3] z-10" onClick={(e) => e.stopPropagation()}>
        {fragments.map((frag, i) => (
          <motion.div
            key={i}
            className="absolute overflow-hidden rounded-xl"
            style={{
              left: `${frag.x}%`, top: `${frag.y}%`,
              width: `${frag.w}%`, height: `${frag.h}%`,
              boxShadow: assembled ? "inset 1px 1px 0 rgba(255,255,255,0.4), inset -1px -1px 0 rgba(255,255,255,0.3), 0 4px 16px rgba(0,0,0,0.2)" : "none",
            }}
            initial={{ x: frag.dx * 4, y: frag.dy * 4, rotate: frag.rot * 3, opacity: 0, scale: 0.6 }}
            animate={assembled
              ? { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
              : { x: frag.dx, y: frag.dy, rotate: frag.rot, opacity: 0.6, scale: 0.85 }
            }
            transition={{
              duration: assembled ? 0.9 : 0.3,
              delay: assembled ? i * 0.03 : 0,
              ease: assembled ? [0.16, 1, 0.3, 1] : "easeIn",
            }}
          >
            <div className="absolute inset-0 z-10" style={{ background: "rgba(255,255,255,0.15)" }} />
            <div className="w-full h-full"
              style={{
                backgroundImage: `url(${img})`,
                backgroundSize: `${100 / (frag.w / 100)}% ${100 / (frag.h / 100)}%`,
                backgroundPosition: `${frag.x}% ${frag.y}%`,
              }} />
          </motion.div>
        ))}
        {assembled && (
          <motion.div className="absolute inset-0 rounded-2xl pointer-events-none z-20"
            style={{
              boxShadow: "inset 2px 2px 1px rgba(255,255,255,0.5), inset -1px -1px 1px rgba(255,255,255,0.4), 0 12px 40px rgba(0,0,0,0.3)",
              background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(255,255,255,0.08) 100%)",
            }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />
        )}
      </div>
    </ClickOverlay>
  );
}

// ─── LIQUID GLASS GALLERY (Scale click) ─────────────────────────────
function CinematicLightbox({ img, onClose }: { img: string; onClose: () => void }) {
  return (
    <ClickOverlay onClose={onClose}>
      <LiquidGlassFilter />
      <motion.div className="absolute inset-0"
        style={{ backdropFilter: "blur(60px) saturate(1.6) brightness(0.7)", WebkitBackdropFilter: "blur(60px) saturate(1.6) brightness(0.7)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} />
      <motion.div
        className="relative z-10"
        initial={{ scale: 0.5, opacity: 0, rotateX: 15 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 150, delay: 0.15 }}
        onClick={(e) => e.stopPropagation()}
        style={{ perspective: "1200px" }}
      >
        <div className="relative rounded-[2rem] overflow-hidden" style={{ width: "min(88vw, 700px)" }}>
          <div className="absolute inset-0 z-0 rounded-[2rem]" style={{ backdropFilter: "blur(4px)", filter: "url(#hero-glass-distortion)" }} />
          <div className="absolute inset-0 z-10" style={{ background: "rgba(255,255,255,0.12)" }} />
          <div className="absolute inset-0 z-20 rounded-[2rem]"
            style={{ boxShadow: "inset 2px 2px 2px rgba(255,255,255,0.6), inset -2px -2px 2px rgba(255,255,255,0.3), 0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.15)" }} />
          <div className="absolute top-0 left-0 right-0 h-1/3 z-20 rounded-t-[2rem]"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)" }} />
          <div className="relative z-30 p-5">
            <motion.div className="rounded-2xl overflow-hidden"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <img src={img} alt="" className="w-full aspect-video object-cover" />
            </motion.div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                {["☀️", "🌊", "🏗️"].map((e, i) => (
                  <motion.div key={i} className="px-3 py-1.5 rounded-full text-xs"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), 0 2px 8px rgba(0,0,0,0.1)",
                    }}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}>
                    {e}
                  </motion.div>
                ))}
              </div>
              <motion.p className="text-white/60 text-xs tracking-widest uppercase"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
                Edge City Patagonia · 2025
              </motion.p>
            </div>
          </div>
        </div>
      </motion.div>
    </ClickOverlay>
  );
}

// ─── LIQUID GLASS POLAROID DEVELOP (Tilt click) ─────────────────────
function PolaroidDevelop({ img, onClose }: { img: string; onClose: () => void }) {
  const [developProgress, setDevelopProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      setDevelopProgress(Math.min(frame / 50, 1));
      if (frame >= 50) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <ClickOverlay onClose={onClose}>
      <LiquidGlassFilter />
      <motion.div className="absolute inset-0"
        style={{ backdropFilter: "blur(30px) saturate(1.5)", WebkitBackdropFilter: "blur(30px) saturate(1.5)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
      <div className="absolute inset-0 bg-black/25" />
      <motion.div
        className="relative z-10"
        initial={{ y: -80, rotate: -8, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, rotate: 2, opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 120 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative rounded-3xl overflow-hidden" style={{ width: "min(80vw, 400px)" }}>
          <div className="absolute inset-0 z-0 rounded-3xl" style={{ backdropFilter: "blur(3px)", filter: "url(#hero-glass-distortion)" }} />
          <div className="absolute inset-0 z-10" style={{ background: "rgba(255,255,255,0.22)" }} />
          <div className="absolute inset-0 z-20 rounded-3xl"
            style={{ boxShadow: "inset 2px 2px 1px rgba(255,255,255,0.6), inset -1px -1px 1px rgba(255,255,255,0.4), 0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.12)" }} />
          <div className="absolute top-0 left-0 right-0 h-1/4 z-20 rounded-t-3xl"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 100%)" }} />
          <div className="relative z-30 p-5 pb-14">
            <div className="rounded-2xl overflow-hidden relative aspect-[4/3] bg-white/10">
              <img src={img} alt="" className="w-full h-full object-cover transition-all duration-500"
                style={{
                  filter: `saturate(${developProgress}) brightness(${0.4 + developProgress * 0.6}) contrast(${0.8 + developProgress * 0.2})`,
                  opacity: 0.2 + developProgress * 0.8,
                }} />
              <motion.div className="absolute inset-0"
                style={{ background: `radial-gradient(ellipse at center, transparent ${developProgress * 130}%, rgba(255,255,255,0.7) ${developProgress * 130 + 40}%)` }} />
            </div>
            <motion.div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
                boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), 0 4px 12px rgba(0,0,0,0.15)",
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: developProgress > 0.6 ? 1 : 0, y: developProgress > 0.6 ? 0 : 8 }}>
              <p className="text-white/80 text-xs italic tracking-wide">moments worth remembering ✦</p>
            </motion.div>
          </div>
        </div>
        <motion.p className="text-center text-white/30 text-xs mt-4 tracking-wider"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}>
          {developProgress < 1 ? "developing..." : "tap to close"}
        </motion.p>
      </motion.div>
    </ClickOverlay>
  );
}

// ─── CODE REVEAL POLAROID ───────────────────────────────────────────
function CodeRevealPolaroid({ img, caption, onClickPhoto }: { img: string; caption: string; onClickPhoto: () => void }) {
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
      onClick={onClickPhoto}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: hovered ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 backface-hidden">
          <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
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
function GlitchPolaroid({ img, caption, onClickPhoto }: { img: string; caption: string; onClickPhoto: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative w-32 md:w-44 h-24 md:h-32 cursor-pointer overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClickPhoto}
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
  img, caption, onHover, dimmed, onClickPhoto,
}: { img: string; caption: string; onHover: (h: boolean) => void; dimmed: boolean; onClickPhoto: () => void }) {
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
      onClick={onClickPhoto}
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
function TiltPolaroid({ img, caption, onClickPhoto }: { img: string; caption: string; onClickPhoto: () => void }) {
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
      onClick={onClickPhoto}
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
function FloatingPolaroids({ images }: { images: string[] }) {
  const [anySpotlight, setAnySpotlight] = useState(false);
  const [clickedPhoto, setClickedPhoto] = useState<{ img: string; effect: HoverEffect } | null>(null);

  const handleClose = useCallback(() => setClickedPhoto(null), []);

  const [viewportSize, setViewportSize] = useState<"mobile" | "medium" | "desktop">(() => {
    if (typeof window === "undefined") return "desktop";
    if (window.innerWidth < 768) return "mobile";
    if (window.innerWidth < 1280) return "medium";
    return "desktop";
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setViewportSize("mobile");
      else if (window.innerWidth < 1280) setViewportSize("medium");
      else setViewportSize("desktop");
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Mobile: top 2 polaroids only. Medium/tablet: hidden. Desktop: all 8.
  const positions = useMemo(() => {
    if (viewportSize === "medium") return [];
    if (viewportSize === "mobile") return [
      { top: "2%", left: "2%", rotate: -10, scale: 0.85 },
      { top: "3%", right: "2%", rotate: 7, scale: 0.8 },
    ];
    return [
      { top: "5%", left: "3%", rotate: -12, scale: 0.9 },
      { top: "8%", right: "5%", rotate: 8, scale: 0.85 },
      { top: "55%", left: "2%", rotate: 6, scale: 0.8 },
      { top: "60%", right: "3%", rotate: -9, scale: 0.85 },
      { top: "25%", left: "8%", rotate: -4, scale: 0.75 },
      { top: "30%", right: "7%", rotate: 15, scale: 0.7 },
      { top: "75%", left: "10%", rotate: 10, scale: 0.75 },
      { top: "70%", right: "8%", rotate: -6, scale: 0.8 },
    ];
  }, [viewportSize]);

  const renderPolaroidContent = (img: string, i: number, effect: HoverEffect) => {
    const caption = defaultCaptions[i % defaultCaptions.length];
    const onClickPhoto = () => setClickedPhoto({ img, effect });
    switch (effect) {
      case "code":
        return <CodeRevealPolaroid img={img} caption={caption} onClickPhoto={onClickPhoto} />;
      case "glitch":
        return <GlitchPolaroid img={img} caption={caption} onClickPhoto={onClickPhoto} />;
      case "scale":
        return (
          <ScalePolaroid
            img={img}
            caption={caption}
            onHover={setAnySpotlight}
            dimmed={anySpotlight}
            onClickPhoto={onClickPhoto}
          />
        );
      case "tilt":
        return <TiltPolaroid img={img} caption={caption} onClickPhoto={onClickPhoto} />;
    }
  };

  const renderClickTakeover = () => {
    if (!clickedPhoto) return null;
    switch (clickedPhoto.effect) {
      case "code":
        return <MatrixTakeover img={clickedPhoto.img} onClose={handleClose} />;
      case "glitch":
        return <ShatterTakeover img={clickedPhoto.img} onClose={handleClose} />;
      case "scale":
        return <CinematicLightbox img={clickedPhoto.img} onClose={handleClose} />;
      case "tilt":
        return <PolaroidDevelop img={clickedPhoto.img} onClose={handleClose} />;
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
      {renderClickTakeover()}
    </>
  );
}

// ─── SIDE COLUMNS ───────────────────────────────────────────────────
function SideColumns({ images }: { images: string[] }) {
  const left = images.slice(0, Math.ceil(images.length / 2));
  const right = images.slice(Math.ceil(images.length / 2));

  return (
    <>
      <div className="absolute top-0 left-0 w-36 md:w-52 h-full overflow-hidden z-0 opacity-50">
        <div className="flex flex-col gap-3" style={{ animation: "side-scroll-up 35s linear infinite" }}>
          {[...left, ...left].map((img, i) => (
            <img key={i} src={img} alt="" className="w-full h-40 md:h-52 object-cover rounded-r-lg" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
      </div>
      <div className="absolute top-0 right-0 w-36 md:w-52 h-full overflow-hidden z-0 opacity-50">
        <div className="flex flex-col gap-3" style={{ animation: "side-scroll-down 40s linear infinite" }}>
          {[...right, ...right].map((img, i) => (
            <img key={i} src={img} alt="" className="w-full h-40 md:h-52 object-cover rounded-l-lg" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-black/20 to-transparent" />
      </div>
      <style>{`
        @keyframes side-scroll-up { 0% { transform: translateY(0); } 100% { transform: translateY(-50%); } }
        @keyframes side-scroll-down { 0% { transform: translateY(-50%); } 100% { transform: translateY(0); } }
      `}</style>
    </>
  );
}

// ─── FULL-BLEED MOSAIC ──────────────────────────────────────────────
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
            <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-black/65" />
    </div>
  );
}

// ─── MAIN EXPORT ────────────────────────────────────────────────────
export function HeroPhotoLayout({ mode }: { mode: PhotoLayoutMode }) {
  const { images } = useGalleryImages();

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
