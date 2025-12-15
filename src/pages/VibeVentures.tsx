import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, ExternalLink, Twitter, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import venturesBg from "@/assets/ventures-bg.png";
import { Link, useNavigate } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";
import { supabase } from "@/integrations/supabase/client";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";
const TELEGRAM_LINK = "https://t.me/+1nl8VxnwNONkOGIx";
const TWITTER_LINK = "https://x.com/VibeResidency";

const VibeVentures = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fetch portfolio projects
  const { data: projects } = useQuery({
    queryKey: ["portfolio-projects", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .order("created_at", { ascending: false })
        .limit(6);
      
      if (error) throw error;
      return data;
    },
  });
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleDoubleClick = () => {
    navigate("/app");
  };
  return <div className="min-h-screen bg-background overflow-hidden">
      <StarCursorTrail />
      
      {/* Navigation */}
      <motion.nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm" initial={false} animate={{
      height: isScrolled ? 56 : 72,
      borderBottomWidth: isScrolled ? 2 : 4
    }} transition={{
      duration: 0.3,
      ease: "easeInOut"
    }} style={{
      borderColor: "white"
    }}>
        <div className="container mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          <motion.span className="font-black tracking-tight text-white uppercase cursor-default select-none" animate={{
          fontSize: isScrolled ? "1.25rem" : "1.5rem"
        }} transition={{
          duration: 0.3,
          ease: "easeInOut"
        }} onDoubleClick={handleDoubleClick}>
            Vibe Ventures
          </motion.span>
          
          {/* Desktop Navigation */}
          <motion.div className="hidden md:flex items-center gap-8 text-white/80 font-bold uppercase text-sm tracking-wide" animate={{
          opacity: isScrolled ? 0.9 : 1
        }} transition={{
          duration: 0.3
        }}>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#residencies" className="hover:text-white transition-colors">
              Residencies
            </a>
            <Link to="/gallery" className="hover:text-white transition-colors">
              Gallery
            </Link>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <a href="#join" className="hover:text-white transition-colors">
              Join
            </a>
          </motion.div>
          
          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/thailand" className="px-6 py-2 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all text-sm">
              JOIN
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <motion.button className="md:hidden p-2 text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} whileTap={{
          scale: 0.95
        }}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && <motion.div className="fixed inset-0 z-40 bg-black/98 backdrop-blur-md pt-20" initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -20
      }} transition={{
        duration: 0.3,
        ease: "easeOut"
      }}>
            <div className="container mx-auto px-6 py-8">
              <nav className="flex flex-col gap-6">
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tight hover:text-accent transition-colors">
                  About
                </a>
                <a href="#residencies" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tight hover:text-accent transition-colors">
                  Residencies
                </a>
                <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tight hover:text-accent transition-colors">
                  Gallery
                </Link>
                <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tight hover:text-accent transition-colors">
                  Blog
                </Link>
                <a href="#join" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tight hover:text-accent transition-colors">
                  Join
                </a>
                
                <div className="mt-8 pt-8 border-t border-white/20 flex flex-col gap-4">
                  <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all">
                    Join Community
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <a 
                      href={TWITTER_LINK} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 border-2 border-white/30 hover:border-white text-white transition-colors"
                      aria-label="Follow us on X"
                    >
                      <Twitter className="w-6 h-6" />
                    </a>
                    <a 
                      href={TELEGRAM_LINK} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 border-2 border-white/30 hover:border-white text-white transition-colors"
                      aria-label="Join our Telegram"
                    >
                      <MessageCircle className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </motion.div>}
      </AnimatePresence>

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
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-black text-lg uppercase tracking-wide border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all">
                Join Community
                <ArrowRight className="w-5 h-5" />
              </a>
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
        <VibeGallery />
        <div className="container mx-auto px-6 text-center mt-8">
          <Link 
            to="/gallery" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white font-bold uppercase tracking-wide border-2 border-white/30 hover:border-white transition-all"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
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
                <p className="text-white/80 mb-6 text-lg">Our inaugural residency. A beautiful mountain town and infinite inspiration.</p>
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

      {/* Kids Vibe Coding Section */}
      <section className="py-16 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.a
            href="https://www.instagram.com/reel/DQ_xzyVjovg/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 max-w-3xl mx-auto text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <div>
              <p className="text-white/60 text-lg md:text-xl italic leading-relaxed">
                "We've also been vibe coding with kids, and it's been{" "}
                <span className="text-white font-semibold not-italic">remarkable</span>."
              </p>
              <p className="text-white/40 text-sm mt-2 group-hover:text-white/60 transition-colors flex items-center justify-center md:justify-start gap-1">
                Watch on Instagram
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </p>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Portfolio Section */}
      {projects && projects.length > 0 && (
        <section className="py-24 bg-black">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
                Community Projects
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                What our residents have built during their time with us
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 max-w-6xl mx-auto border-4 border-white">
              {projects.map((project, index) => (
                <motion.a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-4 border-white bg-black p-0 block"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  {project.image_url && (
                    <div className="aspect-video overflow-hidden bg-black/50 border-b-4 border-white">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-black text-white uppercase mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                      {project.title}
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    {project.description && (
                      <p className="text-white/60 text-sm line-clamp-2">
                        {project.description}
                      </p>
                    )}
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-black uppercase tracking-wide border-4 border-white hover:bg-white hover:text-black transition-all"
              >
                View All Projects
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}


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
              Join our community of builders, creators, and dreamers. Connect with us on Telegram.
            </p>
            <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-black text-xl uppercase tracking-wide border-4 border-black hover:bg-transparent hover:text-black transition-all">
              Join Community
              <ArrowRight className="w-6 h-6" />
            </a>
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
              <Link to="/gallery" className="hover:text-background transition-colors">
                Gallery
              </Link>
              <Link to="/blog" className="hover:text-background transition-colors">
                Blog
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href={TWITTER_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 hover:text-accent transition-colors"
                aria-label="Follow us on X"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href={TELEGRAM_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 hover:text-accent transition-colors"
                aria-label="Join our Telegram"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-background/20 text-center">
            <p className="text-background/40 text-sm font-bold uppercase">
              © 2025 Vibe Ventures
            </p>
          </div>
        </div>
      </footer>
    </div>;
};
export default VibeVentures;