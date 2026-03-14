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
function CinematicFrame({ images }: { images: string[] }) {
  const top = images.slice(0, Math.ceil(images.length / 2));
  const bottom = images.slice(Math.ceil(images.length / 2));
  const durTop = Math.max(25, top.length * 5);
  const durBottom = Math.max(30, bottom.length * 6);

  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div
          className="flex gap-3 h-full"
          style={{
            animation: `cinematic-scroll-left ${durTop}s linear infinite`,
            width: "max-content",
          }}
        >
          {[...top, ...top].map((img, i) => (
            <img key={i} src={img} alt="" className="h-full w-auto object-cover rounded-b-lg" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-44 md:h-56 overflow-hidden z-0 opacity-70">
        <div
          className="flex gap-3 h-full"
          style={{
            animation: `cinematic-scroll-right ${durBottom}s linear infinite`,
            width: "max-content",
          }}
        >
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

// ─── MATRIX RAIN TAKEOVER (Code Reveal click) ───────────────────────
function MatrixTakeover({ img, onClose }: { img: string; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = "VibeCode01アイウエオカキクケコ{}[]();=>".split("");
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    let frame = 0;
    const interval = setInterval(() => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0f0";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = `hsl(${120 + Math.random() * 40}, 100%, ${50 + Math.random() * 30}%)`;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      frame++;
      if (frame > 40) setShowPhoto(true);
    }, 33);

    return () => clearInterval(interval);
  }, []);

  return (
    <ClickOverlay onClose={onClose}>
      <canvas ref={canvasRef} className="absolute inset-0" />
      <AnimatePresence>
        {showPhoto && (
          <motion.div
            className="relative z-10 max-w-[80vw] max-h-[80vh]"
            initial={{ scale: 0, opacity: 0, rotateZ: -10 }}
            animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white p-3 shadow-2xl shadow-green-500/30">
              <img src={img} alt="" className="max-w-[75vw] max-h-[70vh] object-contain" />
              <p className="font-mono text-xs text-green-500 mt-2 text-center animate-pulse">
                {'>'} file decoded successfully_
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ClickOverlay>
  );
}

// ─── SHATTER TAKEOVER (Glitch click) ────────────────────────────────
function ShatterTakeover({ img, onClose }: { img: string; onClose: () => void }) {
  const [phase, setPhase] = useState<"explode" | "reassemble">("explode");
  const fragments = useMemo(() => {
    const frags: { x: number; y: number; w: number; h: number; dx: number; dy: number; rot: number }[] = [];
    const cols = 5, rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        frags.push({
          x: (c / cols) * 100,
          y: (r / rows) * 100,
          w: 100 / cols,
          h: 100 / rows,
          dx: (Math.random() - 0.5) * 200,
          dy: (Math.random() - 0.5) * 200,
          rot: (Math.random() - 0.5) * 360,
        });
      }
    }
    return frags;
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setPhase("reassemble"), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ClickOverlay onClose={onClose}>
      <div className="absolute inset-0 bg-black/90" />
      <div
        className="relative w-[70vw] max-w-[600px] aspect-[4/3]"
        onClick={(e) => e.stopPropagation()}
      >
        {fragments.map((frag, i) => (
          <motion.div
            key={i}
            className="absolute overflow-hidden"
            style={{
              left: `${frag.x}%`,
              top: `${frag.y}%`,
              width: `${frag.w}%`,
              height: `${frag.h}%`,
            }}
            initial={{
              x: frag.dx * 3,
              y: frag.dy * 3,
              rotate: frag.rot,
              opacity: 0,
              scale: 0.5,
            }}
            animate={phase === "reassemble" ? {
              x: 0,
              y: 0,
              rotate: 0,
              opacity: 1,
              scale: 1,
            } : {
              x: frag.dx,
              y: frag.dy,
              rotate: frag.rot * 0.5,
              opacity: 0.7,
              scale: 0.8,
            }}
            transition={{
              duration: phase === "reassemble" ? 0.8 : 0.4,
              delay: phase === "reassemble" ? i * 0.02 : 0,
              ease: phase === "reassemble" ? "easeOut" : "easeIn",
            }}
          >
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `url(${img})`,
                backgroundSize: `${100 / (frag.w / 100)}% ${100 / (frag.h / 100)}%`,
                backgroundPosition: `${frag.x}% ${frag.y}%`,
                filter: phase === "explode" ? "hue-rotate(90deg) saturate(3)" : "none",
                transition: "filter 0.5s",
              }}
            />
          </motion.div>
        ))}
        {phase === "reassemble" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,200,0.03) 3px, rgba(0,255,200,0.03) 4px)",
            }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 2, delay: 1 }}
          />
        )}
      </div>
      <motion.p
        className="absolute bottom-12 left-0 right-0 text-center font-mono text-sm text-cyan-400/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        [ fragment_recovery: complete ]
      </motion.p>
    </ClickOverlay>
  );
}

// ─── CINEMATIC LIGHTBOX (Scale click) ───────────────────────────────
function CinematicLightbox({ img, onClose }: { img: string; onClose: () => void }) {
  return (
    <ClickOverlay onClose={onClose}>
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      {/* Film grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] z-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-[12vh] bg-black z-30" />
      <div className="absolute bottom-0 left-0 right-0 h-[12vh] bg-black z-30" />

      <motion.div
        className="relative z-10 w-[85vw] max-w-[900px] aspect-video overflow-hidden"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.img
          src={img}
          alt=""
          className="w-full h-full object-cover"
          animate={{ scale: [1, 1.08] }}
          transition={{ duration: 8, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_120px_40px_rgba(0,0,0,0.6)]" />
      </motion.div>

      <motion.p
        className="absolute bottom-[14vh] left-0 right-0 text-center text-white/60 text-sm tracking-[0.3em] uppercase z-40"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        edge esmeralda · 2025
      </motion.p>
    </ClickOverlay>
  );
}

// ─── POLAROID DEVELOP (Tilt click) ──────────────────────────────────
function PolaroidDevelop({ img, onClose }: { img: string; onClose: () => void }) {
  const [developProgress, setDevelopProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      setDevelopProgress(Math.min(frame / 60, 1));
      if (frame >= 60) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <ClickOverlay onClose={onClose}>
      <div className="absolute inset-0 bg-black/85" />
      <motion.div
        className="relative z-10"
        initial={{ y: -100, rotate: -5, opacity: 0 }}
        animate={{ y: 0, rotate: 2, opacity: 1 }}
        transition={{ type: "spring", damping: 15, stiffness: 100 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Polaroid frame */}
        <div className="bg-white p-4 pb-16 shadow-2xl shadow-black/50" style={{ width: "min(80vw, 420px)" }}>
          <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover transition-all duration-300"
              style={{
                filter: `saturate(${developProgress}) brightness(${0.3 + developProgress * 0.7}) contrast(${0.7 + developProgress * 0.3})`,
                opacity: 0.15 + developProgress * 0.85,
              }}
            />
            {/* Chemical developing overlay */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at center, transparent ${developProgress * 120}%, rgba(255,250,240,0.9) ${developProgress * 120 + 30}%)`,
              }}
            />
            {developProgress < 0.5 && (
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, rgba(180,160,100,0.3) 0%, rgba(100,80,50,0.2) 100%)",
                  mixBlendMode: "overlay",
                }}
              />
            )}
          </div>
          {/* Bottom strip with handwritten text */}
          <motion.p
            className="mt-3 text-center text-sm text-neutral-500 italic"
            style={{ fontFamily: "'Caveat', cursive" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: developProgress > 0.7 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            a moment worth remembering ✦
          </motion.p>
        </div>
        {/* Shake instruction */}
        <motion.p
          className="text-center text-white/40 text-xs mt-4 tracking-wider"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {developProgress < 1 ? "developing..." : "click anywhere to close"}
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
  img,
  caption,
  onHover,
  dimmed,
  onClickPhoto,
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
