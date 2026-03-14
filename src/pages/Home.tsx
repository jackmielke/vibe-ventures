import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Cpu, Sparkles, Users, Calendar, Zap, Film, Image, Columns, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";
import { HeroPhotoLayout, type PhotoLayoutMode } from "@/components/HeroPhotoLayouts";
import { useIsMobile } from "@/hooks/use-mobile";

const TELEGRAM_LINK = "https://t.me/+1nl8VxnwNONkOGIx";

const Home = () => {
  const isMobile = useIsMobile();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [photoLayout, setPhotoLayout] = useState<PhotoLayoutMode>("cinematic");

  const layoutOptions: { mode: PhotoLayoutMode; icon: typeof Film; label: string }[] = [
    { mode: "cinematic", icon: Film, label: "Cinematic" },
    { mode: "polaroids", icon: Image, label: "Polaroids" },
    { mode: "columns", icon: Columns, label: "Columns" },
    { mode: "mosaic", icon: LayoutGrid, label: "Mosaic" },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Fixed Background - moving clouds video */}
      <div className="fixed inset-0 z-0">
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ filter: "brightness(0.9)" }}>
            <source src="/videos/edge-bg.mp4" type="video/mp4" />
        </video>
        {/* Static fallback if video fails to load */}
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{ backgroundImage: "url('/images/cloud-bg.png')", filter: "brightness(1) saturate(1.2)" }} />

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10">

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
          
          {/* Photo layout layer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={photoLayout}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <HeroPhotoLayout mode={photoLayout} />
            </motion.div>
          </AnimatePresence>

          {/* Content - above photos */}
          <div className="relative z-10">
            <img
              src="/images/vibe-logo-smiley.png"
              alt="Vibe Code Residency logo — click to animate background"
              className="w-20 h-20 md:w-28 md:h-28 mb-6 opacity-80 cursor-pointer hover:scale-110 transition-transform duration-300 mx-auto"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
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

            {/* Frosted glass pill — subtext */}
            <motion.div
              className="mt-8 inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}>
              <p className="text-lg md:text-xl text-white font-medium px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-black/10">
                A month-long living lab for AI native builders, in community.
              </p>
            </motion.div>

            {/* Frosted glass pill — date & location */}
            <motion.div
              className="mt-4 inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}>
              <p className="text-sm md:text-base text-white/90 font-medium tracking-widest uppercase px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                May 30th – June 27th · Edge Esmeralda · Healdsburg, California
              </p>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1 }}>
              <Link
                to="/form"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-black text-lg uppercase tracking-wide hover:bg-white/90 transition-all">
                Apply to Join
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-bold text-lg uppercase tracking-wide border-2 border-white/40 hover:border-white hover:bg-white/10 transition-all">
                Join Community
              </a>
            </motion.div>

            {/* Layout toggle buttons */}
            <motion.div
              className="mt-8 flex gap-2 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}>
              {layoutOptions.map(({ mode, icon: Icon, label }) => (
                <button
                  key={mode}
                  onClick={() => setPhotoLayout(mode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                    photoLayout === mode
                      ? "bg-white/25 backdrop-blur-md text-white border border-white/30"
                      : "bg-white/5 backdrop-blur-sm text-white/50 border border-white/10 hover:bg-white/15 hover:text-white/80"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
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

        {/* Sliding Photo Gallery - right under hero */}
        <section className="-mt-16 relative z-10">
          <VibeGallery />
        </section>

        {/* Track Quick Links */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}>
              
              <a href="#os-builders" className="block border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:bg-white/10 transition-all group">
                <Cpu className="w-10 h-10 mb-4 text-white/70 group-hover:text-white transition-colors" />
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">OS Builders</h3>
                <p className="text-white/50">Ship an AI-native company operating system in a month. Real businesses, sponsored builders.</p>
                <span className="inline-flex items-center gap-1 mt-4 text-white/60 group-hover:text-white text-sm font-bold uppercase tracking-wide transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}>
              
              <a href="#vibe-camp" className="block border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:bg-white/10 transition-all group">
                <Sparkles className="w-10 h-10 mb-4 text-white/70 group-hover:text-white transition-colors" />
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Vibe Camp</h3>
                <p className="text-white/50">A little school of magic. Kids and adults building apps, games, and worlds together.</p>
                <span className="inline-flex items-center gap-1 mt-4 text-white/60 group-hover:text-white text-sm font-bold uppercase tracking-wide transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* What Is This Section */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>

              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8">
                What We're Building
              </h2>
              <p className="text-xl md:text-2xl text-white/70 leading-relaxed mb-6">
                A month-long build container inside Edge Esmeralda - a popup village 
                where 15+ core builders live, create, and ship together. Open doors 
                to the broader village. Two flagship tracks.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {[
                { icon: Users, label: "Long-term games with long-term people", desc: "Trust compounds over time. Relationships over transactions." },
                { icon: Zap, label: "Everyone is a builder", desc: "Lower barriers to creation. Participation over consumption." },
                { icon: Sparkles, label: "Shared ownership", desc: "Aligned incentives. Collective upside." }].
                map((pillar, i) =>
                <motion.div
                  key={i}
                  className="border border-white/10 bg-white/5 p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}>
                  
                    <pillar.icon className="w-8 h-8 mb-4 text-white/60" />
                    <h3 className="text-lg font-bold uppercase tracking-tight mb-2">{pillar.label}</h3>
                    <p className="text-white/50 text-sm">{pillar.desc}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </section>


        {/* OS Builders Track */}

        {/* OS Builders Track */}
        <section id="os-builders" className="py-24 px-6 scroll-mt-8">
          <div className="max-w-4xl mx-auto border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>

              <div className="flex items-center gap-3 mb-6">
                <Cpu className="w-8 h-8" />
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                  OS Builders
                </h2>
              </div>
              <p className="text-xl text-white/70 leading-relaxed mb-8">
                15+ builders, sponsored by their companies, each shipping an AI-native 
                "company OS" on top of an already-profitable business. Think: Catering OS, 
                VC Fund OS, Agency OS, Community Ops OS.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-bold uppercase mb-3">What you ship</h3>
                  <p className="text-white/60">A usable v1 of your company's AI-native operating system - dashboards, agents, workflows, automations - built with tools like Lovable, in a month.</p>
                </div>
                <div className="border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-bold uppercase mb-3">What you leave with</h3>
                  <p className="text-white/60">A shipped product, a published case study, and a network of founders who've done the same transformation alongside you.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>


        {/* Vibe Camp (Kids) */}

        {/* Vibe Camp (Kids) */}
        <section id="vibe-camp" className="py-24 px-6 scroll-mt-8">
          <div className="max-w-4xl mx-auto border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>

              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8" />
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                  Vibe Camp
                </h2>
              </div>
              <p className="text-2xl md:text-3xl text-white font-bold leading-tight mb-4">
                This isn't school.
              </p>
              <p className="text-xl text-white/70 leading-relaxed mb-4">
                We take children and their creativity seriously. Together we create 
                completely new types of apps, games, and worlds.
              </p>
              <p className="text-lg text-white/50 leading-relaxed mb-8 italic">
                Freedom is the starting point, not the reward.
              </p>
              <div className="border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-bold uppercase mb-3">The rhythm</h3>
                <ul className="space-y-2 text-white/60">
                  <li>• 2x/week adult-kid crossover build sessions</li>
                  <li>• Studios: Build, Art + Story, Nature + Wonder, Game + Logic, Vibe Coding</li>
                  <li>• A simple arc that produces a demo day</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>


        {/* Monthly Rhythm */}

        {/* Monthly Rhythm */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>

              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-8 h-8" />
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                  The Month
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                { title: "Weekly Guest Workshops", desc: "Practitioners running hands-on sessions" },
                { title: "2x/week OS Build Sessions", desc: "Bring real businesses, build together" },
                { title: "2x/week Vibe Camp Crossover", desc: "Adult-kid collaborative creation" },
                { title: "Weekly Edge Theme Sync", desc: "Our cadence syncs with Esmeralda's arc" },
                { title: "End-of-Month Buildathon", desc: "Ship it. Demo day. Celebrate." }].
                map((item, i) =>
                <motion.div
                  key={i}
                  className="border border-white/10 bg-white/5 p-5"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}>
                  
                    <h3 className="font-bold uppercase text-sm tracking-wide mb-1">{item.title}</h3>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </section>


        {/* Apply CTA */}
        <section className="py-32 px-6 text-center">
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
              May 30th - June 27th, Healdsburg, California.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/form"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-xl uppercase tracking-wide hover:bg-white/90 transition-all">
                
                Apply Now
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/ventures"
                className="inline-flex items-center gap-2 px-10 py-5 bg-transparent text-white font-bold text-xl uppercase tracking-wide border-2 border-white/40 hover:border-white hover:bg-white/10 transition-all">
                
                Learn More
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/10">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">© 2026 Vibe Ventures</p>
            <div className="flex gap-6">
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors text-sm">Telegram</a>
              <Link to="/ventures" className="text-white/40 hover:text-white transition-colors text-sm">About</Link>
              <Link to="/gallery" className="text-white/40 hover:text-white transition-colors text-sm">Gallery</Link>
              <Link to="/blog" className="text-white/40 hover:text-white transition-colors text-sm">Blog</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>);

};

export default Home;