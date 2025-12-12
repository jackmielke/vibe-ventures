import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import venturesBg from "@/assets/ventures-bg.png";
import { Link, useNavigate } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";
const VibeVentures = () => {
  const navigate = useNavigate();
  const handleDoubleClick = () => {
    navigate("/app");
  };
  return <div className="min-h-screen bg-background overflow-hidden">
      <StarCursorTrail />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-4 border-black">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-2xl font-black tracking-tight text-white uppercase cursor-default select-none" onDoubleClick={handleDoubleClick}>
            Vibe Ventures
          </span>
          <div className="hidden md:flex items-center gap-8 text-white/80 font-bold uppercase text-sm tracking-wide">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#residencies" className="hover:text-white transition-colors">
              Residencies
            </a>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <a href="#join" className="hover:text-white transition-colors">
              Join
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/thailand" className="px-6 py-2 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all">🏝️ JOIN THAILAND</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0" style={{
        backgroundImage: `url(${venturesBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-foreground leading-[0.85] uppercase" style={{
            textShadow: "6px 6px 0px rgba(0,0,0,0.3)"
          }} initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }}>
              Build Dreams
              <br />
              <span className="text-foreground">That Catch Fire</span>
            </motion.h1>

            <motion.p className="mt-8 text-xl md:text-2xl text-foreground/90 max-w-xl leading-relaxed font-medium" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2,
            duration: 0.8
          }}>
              Bringing together the most ambitious builders, creators, and
              dreamers in stunning locations around the world.
            </motion.p>

            <motion.div className="mt-10 flex flex-wrap gap-4" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.8
          }}>
              <Link to="/thailand" className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-black text-lg uppercase tracking-wide border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all">
                Join Thailand 2026
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#about" className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-foreground font-black text-lg uppercase tracking-wide border-4 border-foreground hover:bg-foreground hover:text-background transition-all">
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </section>


      {/* About Section */}
      <section id="about" className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-4xl mx-auto text-center" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }}>
            <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tight">
              More Than a Retreat.
              <br />
              <span className="text-accent">A Movement.</span>
            </h2>
            <p className="text-xl text-background/80 leading-relaxed max-w-2xl mx-auto">
              We curate transformative experiences where ambitious people come
              together to build, learn, and grow. The best ideas emerge when
              brilliant minds connect in inspiring environments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-8 bg-black">
        <VibeGallery images={["/lovable-uploads/thailand-1.png", "/lovable-uploads/thailand-2.png", "/lovable-uploads/thailand-3.png", "/lovable-uploads/thailand-4.png", "/lovable-uploads/thailand-5.png", "/lovable-uploads/thailand-6.png", "/lovable-uploads/thailand-7.png", "/lovable-uploads/thailand-8.png", "/lovable-uploads/thailand-9.png", "/lovable-uploads/thailand-10.png", "/lovable-uploads/thailand-11.png", "/lovable-uploads/thailand-12.png"]} />
      </section>

      {/* Residencies Section - Neo-Brutalist Grid */}
      <section id="residencies" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <motion.h2 className="text-5xl md:text-6xl font-black text-white text-center mb-16 uppercase tracking-tight" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }}>
            Our Residencies
          </motion.h2>

          {/* Brutalist Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 max-w-6xl mx-auto border-4 border-white">
            {/* Patagonia Card - Past */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }}>
              <div className="bg-secondary p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-black text-sm font-black uppercase tracking-wide mb-4">
                  Completed
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-black uppercase">
                  Patagonia
                </h3>
                <p className="text-black/80 mt-2 font-bold uppercase tracking-wide">
                  Argentina • Oct 18 – Nov 15, 2025
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Our inaugural residency. Mountains, glaciers, and infinite inspiration.
                </p>
                <Link to="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Thailand Card */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }}>
              <div className="bg-accent p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black text-white text-sm font-black uppercase tracking-wide mb-4">
                  Now Accepting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-black uppercase">
                  Thailand
                </h3>
                <p className="text-black/80 mt-2 font-bold uppercase tracking-wide">
                  Koh Phangan • Feb 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Two months of intensive building in paradise. Co-living, co-working, co-creating.
                </p>
                <Link to="/thailand" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all">
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* San Francisco Card */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }}>
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Coming Soon
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  San Francisco
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  California • Apr 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  The heart of innovation and creativity. Where builders build.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Join Waitlist
                </span>
              </div>
            </motion.div>

            {/* Edge Esmeralda Card */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }}>
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Partner Event
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Edge Esmeralda
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Healdsburg, CA • May–Jun 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  A month-long popup village for people building a brighter future.
                </p>
                <a href="https://www.edgeesmeralda.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Koh Phangan Return Card */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }}>
              <div className="bg-primary p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Coming Soon
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Koh Phangan
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Thailand • Late 2026 TBD
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Return to paradise. More details coming soon.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Join Waitlist
                </span>
              </div>
            </motion.div>

            {/* Japan Card */}
            <motion.div className="border-4 border-white bg-black p-0" initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }}>
              <div className="bg-gradient-to-br from-rose-500 to-orange-400 p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Japan
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Tokyo • Sep 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Ancient temples, future tech. Where tradition meets innovation.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Coming 2026
                </span>
              </div>
            </motion.div>

            {/* India Card */}
            <motion.div className="border-4 border-white bg-black p-0 md:col-span-2 lg:col-span-1" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.3
          }}>
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  India
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Mumbai • Nov 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  A vibrant hub of culture, tech, and entrepreneurship.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Coming 2026
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section - Converging Tree */}
      <section className="py-24 bg-black border-t-4 border-white overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.h2 className="text-5xl md:text-6xl font-black text-white text-center mb-4 uppercase tracking-tight" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }}>
            Our Journey
          </motion.h2>
          <motion.p className="text-white/60 text-center mb-12 md:mb-20 text-lg" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }}>
            Two paths converging into one movement
          </motion.p>

          {/* Mobile Tree Layout - Optimized */}
          <div className="md:hidden relative px-2">
            {/* Two Branches Side by Side */}
            <div className="flex gap-2 mb-6">
              {/* Jack's Path - Left */}
              <motion.div 
                className="flex-1 relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                {/* Branch line */}
                <div className="absolute right-0 top-4 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent to-accent/30" />
                
                <div className="pr-3">
                  <div className="inline-block px-2 py-1 bg-accent text-black font-black text-[10px] uppercase tracking-wide mb-3">
                    Jack's Path
                  </div>
                  <div className="space-y-3">
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="absolute right-0 top-1/2 w-2 h-2 bg-accent rounded-full -translate-y-1/2 translate-x-[calc(100%+0.125rem)]" />
                      <span className="text-accent/80 font-bold text-[10px] block">2024</span>
                      <p className="text-white font-bold text-xs leading-tight">Edge City Denver</p>
                    </motion.div>
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="absolute right-0 top-1/2 w-2 h-2 bg-accent rounded-full -translate-y-1/2 translate-x-[calc(100%+0.125rem)]" />
                      <span className="text-accent/80 font-bold text-[10px] block">2024</span>
                      <p className="text-white font-bold text-xs leading-tight">Edge City Lanna</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Mariella's Path - Right */}
              <motion.div 
                className="flex-1 relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {/* Branch line */}
                <div className="absolute left-0 top-4 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-secondary to-secondary/30" />
                
                <div className="pl-3">
                  <div className="inline-block px-2 py-1 bg-secondary text-black font-black text-[10px] uppercase tracking-wide mb-3">
                    Mariella's Path
                  </div>
                  <div className="space-y-3">
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="absolute left-0 top-1/2 w-2 h-2 bg-secondary rounded-full -translate-y-1/2 -translate-x-[calc(100%+0.125rem)]" />
                      <span className="text-secondary font-bold text-[10px] block">2025</span>
                      <p className="text-white font-bold text-xs leading-tight">Edge City Austin</p>
                    </motion.div>
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="absolute left-0 top-1/2 w-2 h-2 bg-secondary rounded-full -translate-y-1/2 -translate-x-[calc(100%+0.125rem)]" />
                      <span className="text-secondary font-bold text-[10px] block">2024-25</span>
                      <p className="text-white font-bold text-xs leading-tight">Epic Adventures</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Convergence SVG */}
            <motion.div 
              className="relative flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <svg width="200" height="50" viewBox="0 0 200 50" className="overflow-visible">
                {/* Left branch curve */}
                <motion.path 
                  d="M 50 0 Q 50 25 100 45" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                />
                {/* Right branch curve */}
                <motion.path 
                  d="M 150 0 Q 150 25 100 45" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />
                {/* Convergence point */}
                <motion.circle 
                  cx="100" 
                  cy="45" 
                  r="6" 
                  fill="white"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring" }}
                />
              </svg>
            </motion.div>

            {/* Edge Esmeralda - Convergence Point */}
            <motion.div 
              className="text-center py-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="inline-block px-3 py-1 bg-white text-black font-black text-sm uppercase tracking-wide">
                May 2025
              </div>
              <h3 className="text-xl font-black text-white uppercase mt-2">
                Edge Esmeralda
              </h3>
              <p className="text-white/60 text-xs mt-1">
                Jack and Mariella meet. A shared vision emerges.
              </p>
            </motion.div>

            {/* Post-Convergence Timeline */}
            <div className="relative pt-2">
              {/* Central trunk line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/40 -translate-x-1/2" />
              
              {/* Patagonia */}
              <motion.div 
                className="relative text-center py-4"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="absolute left-1/2 top-4 w-3 h-3 bg-primary rounded-full -translate-x-1/2 z-10" />
                <div className="pt-6">
                  <span className="inline-block px-2 py-0.5 bg-primary text-white font-black text-[10px] uppercase">Nov 2025</span>
                  <h4 className="text-sm font-black text-white uppercase mt-1">Patagonia Residency</h4>
                  <p className="text-white/50 text-[10px] mt-0.5">First Vibe Code Residency</p>
                </div>
              </motion.div>

              {/* Vibe Ventures 2026 */}
              <motion.div 
                className="relative text-center py-4"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="absolute left-1/2 top-4 w-3 h-3 bg-accent rounded-full -translate-x-1/2 z-10" />
                <div className="pt-6">
                  <span className="inline-block px-2 py-0.5 bg-gradient-to-r from-accent to-secondary text-black font-black text-[10px] uppercase">2026</span>
                  <h4 className="text-sm font-black text-white uppercase mt-1">Vibe Ventures</h4>
                  <p className="text-white/50 text-[10px] mt-0.5">Thailand launch & Edge Esmeralda 2026</p>
                </div>
              </motion.div>

              {/* Future */}
              <motion.div 
                className="relative text-center py-4"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="absolute left-1/2 top-4 w-3 h-3 bg-white/50 rounded-full -translate-x-1/2 z-10" />
                <div className="pt-6">
                  <span className="inline-block px-2 py-0.5 bg-white/20 text-white font-black text-[10px] uppercase border border-white/30">Future</span>
                  <h4 className="text-sm font-black text-white uppercase mt-1">Global Expansion</h4>
                  <p className="text-white/50 text-[10px] mt-0.5">Portugal, Japan, and beyond</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Desktop Tree Layout */}
          <div className="hidden md:block max-w-5xl mx-auto relative" style={{
          minHeight: '700px'
        }}>
            {/* SVG Tree Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet">
              {/* Jack's branch (left) - curved path */}
              <motion.path d="M 150 50 L 150 180 Q 150 280 500 320" stroke="hsl(var(--accent))" strokeWidth="4" fill="none" strokeLinecap="round" initial={{
              pathLength: 0
            }} whileInView={{
              pathLength: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 1.2,
              ease: "easeInOut"
            }} />
              {/* Jack's branch nodes */}
              <motion.circle cx="150" cy="50" r="8" fill="hsl(var(--accent))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.2
            }} />
              <motion.circle cx="150" cy="120" r="6" fill="hsl(var(--accent))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.4
            }} />
              <motion.circle cx="150" cy="180" r="6" fill="hsl(var(--accent))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.6
            }} />

              {/* Mariella's branch (right) - curved path */}
              <motion.path d="M 850 50 L 850 180 Q 850 280 500 320" stroke="hsl(var(--secondary))" strokeWidth="4" fill="none" strokeLinecap="round" initial={{
              pathLength: 0
            }} whileInView={{
              pathLength: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 1.2,
              ease: "easeInOut",
              delay: 0.2
            }} />
              {/* Mariella's branch nodes */}
              <motion.circle cx="850" cy="50" r="8" fill="hsl(var(--secondary))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.3
            }} />
              <motion.circle cx="850" cy="120" r="6" fill="hsl(var(--secondary))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.5
            }} />
              <motion.circle cx="850" cy="180" r="6" fill="hsl(var(--secondary))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.7
            }} />

              {/* Convergence point */}
              <motion.circle cx="500" cy="320" r="16" fill="white" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.8,
              type: "spring"
            }} />
              
              {/* Main trunk after convergence */}
              <motion.path d="M 500 340 L 500 650" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" initial={{
              pathLength: 0
            }} whileInView={{
              pathLength: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8,
              ease: "easeInOut",
              delay: 1
            }} />
              {/* Post-convergence nodes */}
              <motion.circle cx="500" cy="440" r="10" fill="hsl(var(--primary))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 1.2
            }} />
              <motion.circle cx="500" cy="540" r="10" fill="hsl(var(--accent))" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 1.4
            }} />
              <motion.circle cx="500" cy="640" r="10" fill="white" fillOpacity="0.6" initial={{
              scale: 0
            }} whileInView={{
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              delay: 1.6
            }} />
            </svg>

            {/* Content Labels - Jack's Path */}
            <motion.div className="absolute left-0 top-0 w-[200px]" initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }}>
              <div className="inline-block px-3 py-1 bg-accent text-black font-black text-sm uppercase tracking-wide mb-4">
                Jack's Path
              </div>
              <div className="space-y-8 pl-2">
                <div>
                  <span className="text-accent font-bold text-xs uppercase">2024</span>
                  <h4 className="text-lg font-black text-white uppercase">Edge City Denver</h4>
                  <p className="text-white/50 text-xs">Pop-up city magic begins</p>
                </div>
                <div>
                  <span className="text-accent font-bold text-xs uppercase">2024</span>
                  <h4 className="text-lg font-black text-white uppercase">Edge City Lanna</h4>
                  <p className="text-white/50 text-xs">Chiang Mai community</p>
                </div>
              </div>
            </motion.div>

            {/* Content Labels - Mariella's Path */}
            <motion.div className="absolute right-0 top-0 w-[200px] text-right" initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }}>
              <div className="inline-block px-3 py-1 bg-secondary text-black font-black text-sm uppercase tracking-wide mb-4">
                Mariella's Path
              </div>
              <div className="space-y-8 pr-2">
                <div>
                  <span className="text-secondary font-bold text-xs uppercase">2025</span>
                  <h4 className="text-lg font-black text-white uppercase">Edge City Austin</h4>
                  <p className="text-white/50 text-xs">Builder roots in Texas</p>
                </div>
                <div>
                  <span className="text-secondary font-bold text-xs uppercase">2024-25</span>
                  <h4 className="text-lg font-black text-white uppercase">Epic Adventures</h4>
                  <p className="text-white/50 text-xs">Building & traveling worldwide</p>
                </div>
              </div>
            </motion.div>

            {/* Convergence Label */}
            <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{
            top: '280px'
          }} initial={{
            opacity: 0,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.8
          }}>
              <div className="inline-block px-6 py-3 bg-white text-black font-black text-xl uppercase tracking-wide">
                May 2025
              </div>
              <h3 className="text-3xl font-black text-white uppercase mt-3">
                Edge Esmeralda
              </h3>
              <p className="text-white/60 mt-1 text-sm max-w-xs mx-auto">
                Paths cross in Healdsburg, CA. A shared vision emerges.
              </p>
            </motion.div>

            {/* Post-Convergence Labels */}
            <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{
            top: '420px'
          }} initial={{
            opacity: 0,
            y: 10
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 1.2
          }}>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-primary text-white font-black text-xs uppercase">Nov 2025</span>
                  <h4 className="text-lg font-black text-white uppercase mt-1">Patagonia Residency</h4>
                  <p className="text-white/50 text-xs">First Vibe Code Residency</p>
                </div>
              </div>
            </motion.div>

            <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{
            top: '520px'
          }} initial={{
            opacity: 0,
            y: 10
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 1.4
          }}>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-accent to-secondary text-black font-black text-xs uppercase">2026</span>
                  <h4 className="text-lg font-black text-white uppercase mt-1">Vibe Ventures is Born</h4>
                  <p className="text-white/50 text-xs">Thailand & Edge Esmeralda 2026</p>
                </div>
              </div>
            </motion.div>

            <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{
            top: '620px'
          }} initial={{
            opacity: 0,
            y: 10
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 1.6
          }}>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-white/20 text-white font-black text-xs uppercase border border-white/40">Future</span>
                  <h4 className="text-lg font-black text-white uppercase mt-1">Global Expansion</h4>
                  <p className="text-white/50 text-xs">Portugal, Japan & beyond</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }}>
              <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tight">
                It's About the People
              </h2>
              <p className="text-xl text-background/80 leading-relaxed mb-12">
                Our community is a curated collective of builders, artists,
                founders, engineers, and dreamers. People who ship. People who
                care. People who want to make a dent in the universe.
              </p>
            </motion.div>

            <motion.div className="flex flex-wrap justify-center gap-3" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }}>
              {["Founders", "Engineers", "Designers", "Creators", "Researchers", "Artists", "Writers", "Builders"].map(role => <div key={role} className="px-6 py-3 bg-background text-foreground font-black uppercase tracking-wide border-4 border-background">
                  {role}
                </div>)}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dreams → Reality Morphing Animation Section */}
      <section className="py-32 md:py-48 bg-black overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        <div className="container mx-auto px-6">
          <motion.div 
            className="relative flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* DREAMS text that dissolves into particles */}
            <motion.div
              className="relative"
              initial={{ opacity: 1 }}
              whileInView={{ 
                opacity: [1, 1, 0],
              }}
              viewport={{ once: true }}
              transition={{ 
                duration: 3,
                times: [0, 0.6, 1],
                delay: 0.3
              }}
            >
              <motion.h2 
                className="text-7xl md:text-9xl lg:text-[12rem] font-black text-white uppercase tracking-tighter"
                style={{ textShadow: "0 0 100px rgba(255,255,255,0.3)" }}
                whileInView={{
                  filter: ["blur(0px)", "blur(0px)", "blur(20px)"],
                  letterSpacing: ["0em", "0em", "0.5em"],
                }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 3,
                  times: [0, 0.6, 1],
                  delay: 0.3
                }}
              >
                Dreams
              </motion.h2>
              
              {/* Particle explosion effect */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full bg-white"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    x: (Math.random() - 0.5) * 400,
                    y: (Math.random() - 0.5) * 300,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 2,
                    delay: 1.8 + Math.random() * 0.5,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>

            {/* Morphing arrow that draws itself */}
            <motion.div
              className="my-8 md:my-12"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                rotate: [0, 360, 360]
              }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.5, 
                delay: 2.5,
                rotate: {
                  duration: 2,
                  delay: 2.5
                }
              }}
            >
              <motion.svg 
                width="120" 
                height="120" 
                viewBox="0 0 120 120"
                className="md:w-40 md:h-40"
              >
                <motion.path
                  d="M20 60 L80 60 L65 45 M80 60 L65 75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 2.5 }}
                />
              </motion.svg>
            </motion.div>

            {/* REALITY text that materializes from nothing */}
            <motion.div
              className="relative"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 3.5, duration: 0.5 }}
            >
              <motion.h2 
                className="text-7xl md:text-9xl lg:text-[12rem] font-black uppercase tracking-tighter"
                style={{ 
                  background: "linear-gradient(135deg, hsl(var(--accent)) 0%, hsl(var(--secondary)) 50%, hsl(var(--primary)) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                initial={{ 
                  filter: "blur(30px)",
                  letterSpacing: "0.3em",
                  scale: 0.8
                }}
                whileInView={{ 
                  filter: "blur(0px)",
                  letterSpacing: "0em",
                  scale: 1
                }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 1.5, 
                  delay: 3.5,
                  type: "spring",
                  stiffness: 50
                }}
              >
                Reality
              </motion.h2>
              
              {/* Glowing underline that draws */}
              <motion.div
                className="absolute -bottom-4 left-0 right-0 h-1 md:h-2 bg-gradient-to-r from-transparent via-accent to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 4.5 }}
              />
              
              {/* Pulsing glow behind */}
              <motion.div
                className="absolute inset-0 -z-10"
                style={{
                  background: "radial-gradient(ellipse at center, hsl(var(--accent) / 0.3) 0%, transparent 70%)",
                  filter: "blur(60px)"
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ 
                  opacity: [0, 0.8, 0.4],
                  scale: [0.5, 1.2, 1]
                }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 2, 
                  delay: 3.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 1
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="join" className="py-24 bg-accent">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }}>
            <h2 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase tracking-tight">
              Ready to Build?
            </h2>
            <p className="text-xl text-black/80 max-w-xl mx-auto mb-10">
              Applications for Thailand 2026 are now open. Join 50+ builders for
              two months of creation and connection.
            </p>
            <Link to="/thailand" className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-black text-xl uppercase tracking-wide border-4 border-black hover:bg-transparent hover:text-black transition-all">
              Apply for Thailand
              <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background border-t-4 border-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-xl font-black uppercase tracking-tight">
              Vibe Ventures
            </span>
            <div className="flex items-center gap-6 text-background/60 font-bold uppercase text-sm">
              <Link to="/" className="hover:text-background transition-colors">
                Home
              </Link>
              <Link to="/thailand" className="hover:text-background transition-colors">
                Thailand
              </Link>
              <Link to="/blog" className="hover:text-background transition-colors">
                Blog
              </Link>
              <a href="#about" className="hover:text-background transition-colors">
                About
              </a>
            </div>
            <p className="text-background/40 text-sm font-bold uppercase">
              © 2025 Vibe Ventures
            </p>
          </div>
        </div>
      </footer>
    </div>;
};
export default VibeVentures;