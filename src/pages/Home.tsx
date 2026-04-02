import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users, Zap, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";
import { HeroPhotoLayout } from "@/components/HeroPhotoLayouts";
import { DayInLifeTimeline } from "@/components/DayInLifeTimeline";
import { PatagoniaProof } from "@/components/PatagoniaProof";
import { VibeyTeaser } from "@/components/VibeyTeaser";

const Home = () => {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative min-h-screen">
      {/* ===== HERO SECTION - Clouds Background ===== */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-black text-white">
        {/* Cloud background - only for hero */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
            style={{ filter: "brightness(1)" }}>
              <source src="/videos/edge-bg.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 bg-cover bg-center -z-10"
            style={{ backgroundImage: "url('/images/cloud-bg.png')", filter: "brightness(1) saturate(1.2)" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/15" />
        </div>

        <div className="absolute inset-0 z-[1]">
          <HeroPhotoLayout mode="polaroids" />
        </div>

        <div className="relative z-10">
          <img
            src="/images/vibe-logo-smiley.png"
            alt="Vibe Code Residency logo - click to animate background"
            className="w-20 h-20 md:w-28 md:h-28 mb-6 opacity-80 cursor-pointer hover:scale-110 transition-transform duration-300 mx-auto"
            loading="eager"
            decoding="sync"
            // @ts-ignore
            fetchpriority="high"
            onClick={() => {
              if (videoRef.current) {
                if (playing) {
                  videoRef.current.pause();
                  setPlaying(false);
                } else {
                  videoRef.current.play();
                  setPlaying(true);
                }
              }
            }} />
          
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85]"
            style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.4)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}>
            Vibe Code Residency
          </motion.h1>

          <motion.p
            className="mt-8 text-xl md:text-2xl text-white font-semibold leading-relaxed max-w-2xl mx-auto"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}>
            A month-long living lab for AI-native builders, in community.
          </motion.p>

          <motion.p
            className="mt-3 text-sm md:text-base text-white/80 font-bold tracking-[0.2em] uppercase"
            style={{ textShadow: "1px 1px 6px rgba(0,0,0,0.7)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}>
            May 30 - June 27 · <a href="https://www.edgeesmeralda.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white transition-colors">Edge Esmeralda</a> · Healdsburg, CA
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}>
            <Link
              to="/form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-black text-lg uppercase tracking-wide hover:bg-white/90 transition-all">JOIN US!
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ===== DAY IN THE LIFE - Warm Sand ===== */}
      <div className="bg-[#F5F0E8] text-[#2A2A2A]">
        <DayInLifeTimeline />
      </div>

      {/* ===== VIBEY - Dark Section ===== */}
      <VibeyTeaser />

      {/* ===== WHAT WE'RE BUILDING - Soft Sage ===== */}
      <section className="py-24 px-6 bg-[#E8EDE5] text-[#2A2A2A]">
        <div className="max-w-4xl mx-auto border border-[#2A2A2A]/10 bg-white/60 backdrop-blur-sm p-8 md:p-12 rounded-sm">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>

            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8">
              What We're Building
            </h2>
            <p className="text-xl md:text-2xl text-[#2A2A2A]/70 leading-relaxed mb-6">
              A month-long living lab inside Edge Esmeralda - gathering 15+ AI-native 
              builders in a popup village to live, create, and ship together. Open doors 
              to the broader village. Real projects, real community.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
              { icon: Users, label: "Long-term games with long-term people", desc: "Trust compounds over time. Relationships over transactions." },
              { icon: Zap, label: "Everyone is a builder", desc: "Lower barriers to creation. Participation over consumption." },
              { icon: Sparkles, label: "Shared ownership", desc: "Aligned incentives. Collective upside." }].
              map((pillar, i) =>
              <motion.div
                key={i}
                className="border border-[#2A2A2A]/10 bg-white/50 p-6 rounded-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}>
                
                  <pillar.icon className="w-8 h-8 mb-4 text-[#2A2A2A]/40" />
                  <h3 className="text-lg font-bold uppercase tracking-tight mb-2">{pillar.label}</h3>
                  <p className="text-[#2A2A2A]/50 text-sm">{pillar.desc}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PATAGONIA PROOF - Warm Cream ===== */}
      <div className="bg-[#FAF7F2] text-[#2A2A2A]">
        <PatagoniaProof />
      </div>

      {/* ===== CTA - Back to Black ===== */}
      <section className="py-32 px-6 text-center bg-black text-white">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}>
          
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">
            Ready to build?
          </h2>
          <p className="text-xl text-white/60 mb-10">
            Applications are open for the Vibe Code Residency at Edge Esmeralda. 
            May 30 - June 27, Healdsburg, California.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/form"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-xl uppercase tracking-wide hover:bg-white/90 transition-all">
              Apply Now
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ===== Gallery - Soft Beige ===== */}
      <section className="py-8 bg-[#F5F0E8]">
        <VibeGallery />
      </section>

      {/* ===== Footer - Black ===== */}
      <footer className="py-12 px-6 border-t border-white/10 bg-black text-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© 2026 Vibe Ventures</p>
          <div className="flex gap-6">
            <Link to="/form" className="text-white/40 hover:text-white transition-colors text-sm">Apply</Link>
            <Link to="/gallery" className="text-white/40 hover:text-white transition-colors text-sm">Gallery</Link>
            <Link to="/blog" className="text-white/40 hover:text-white transition-colors text-sm">Blog</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
