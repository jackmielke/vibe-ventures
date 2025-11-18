import { Footer } from "@/components/Footer";
import thailandHero from "@/assets/thailand-hero.png";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { motion } from "framer-motion";
import { Menu, X, Send } from "lucide-react";
import { useState } from "react";
import { Component } from "@/components/ui/liquid-glass";
import ThailandStickyGallery from "@/components/ui/thailand-sticky-gallery";
import { Link } from "react-router-dom";

const Thailand = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-cyan-100">
      {/* Simple Navigation */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all border border-cyan-200"
        >
          {isMenuOpen ? <X size={20} className="text-cyan-900" /> : <Menu size={20} className="text-cyan-900" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-cyan-900/80 backdrop-blur-sm flex items-center justify-center" onClick={() => setIsMenuOpen(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
            <nav className="space-y-4">
              <Link to="/" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Home</Link>
              <Link to="/patagonia" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Patagonia</Link>
              <Link to="/form" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Apply</Link>
            </nav>
          </div>
        </div>
      )}
      
      {/* Hero Section with Fading Background */}
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-52 md:pt-68">
        {/* Background Image with Fade */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-[position:center_20%]"
          style={{ backgroundImage: `url(${thailandHero})` }}
        >
          {/* Gradient Overlay - minimal fade to light turquoise */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-cyan-400"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 
              className="text-7xl md:text-9xl font-playfair font-medium mb-6 text-white"
              style={{ 
                textShadow: '0 0 40px rgba(255, 255, 255, 0.8), 0 0 80px rgba(255, 255, 255, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3)' 
              }}
            >
              Vibe Thailand
            </h1>
            <p 
              className="text-2xl md:text-4xl text-white font-playfair font-light tracking-wide mb-4"
              style={{ 
                textShadow: '0 0 30px rgba(255, 255, 255, 0.7), 0 2px 4px rgba(0, 0, 0, 0.3)' 
              }}
            >
              january 10 - march 10
            </p>
            <p 
              className="text-lg md:text-xl text-white/90 font-light tracking-wide mb-8 max-w-3xl mx-auto"
              style={{ 
                textShadow: '0 0 20px rgba(255, 255, 255, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3)' 
              }}
            >
              A two-month creative tech excursion designed to be the most healthy, happy, and productive months of your year
            </p>
            
            <motion.a
              href="https://t.me/+yjwxvderAC5hN2Ux"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 px-8 py-3 bg-white/10 backdrop-blur-md text-white rounded-full font-playfair text-lg font-light shadow-lg hover:shadow-2xl hover:bg-white/20 transition-all duration-300 border border-white/30"
              style={{ 
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)' 
              }}
            >
              <Send className="w-5 h-5" />
              Join Telegram community
            </motion.a>
          </motion.div>
        </div>
        
        {/* Wavy Transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="#ecfeff"/>
          </svg>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-32 bg-gradient-to-b from-cyan-50 via-white to-cyan-50/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-20">
              <h2 className="text-6xl md:text-7xl font-playfair font-light text-cyan-900 mb-8">
                Koh Phangan
              </h2>
              <div className="w-24 h-px bg-cyan-300 mx-auto mb-8"></div>
              <p className="text-xl md:text-2xl text-cyan-700/80 font-light leading-relaxed max-w-3xl mx-auto">
                An island where wellness is woven into daily life. Where turquoise waters meet creative flow, and a community of 50+ technologists and creators gather to do their best work together.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Gallery */}
      <ThailandStickyGallery />

      {/* Philosophy Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-24"
            >
              <p className="text-3xl md:text-4xl font-playfair font-light text-cyan-900 leading-relaxed mb-6">
                A place where established builders and those discovering their next big idea come together.
              </p>
              <p className="text-xl md:text-2xl text-cyan-700/70 font-light leading-relaxed">
                Inspired by Edge City's vision of collaborative residencies, we're creating a community hub where different houses and projects unite as part of something bigger.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-16 mt-32">
              {[
                { title: "Create", desc: "Build with intention and craftsmanship" },
                { title: "Connect", desc: "Find your people, share your journey" },
                { title: "Explore", desc: "Discover new ways of working and being" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-400 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white"></div>
                  </div>
                  <h3 className="text-2xl font-playfair mb-4 text-cyan-900">{item.title}</h3>
                  <p className="text-cyan-700/70 font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A Day in Vibe Thailand */}
      <section className="py-32 bg-gradient-to-b from-cyan-50/30 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-playfair font-light text-cyan-900 mb-12 text-center">
              A Day in Vibe Thailand
            </h2>
            <div className="w-24 h-px bg-cyan-300 mx-auto mb-16"></div>
            
            <div className="space-y-8">
              {[
                { time: "8-10am", activity: "Start with Muay Thai training, then pick up fresh fruit on the way back" },
                { time: "Mid-morning", activity: "Healthy meals with friends at the community hub" },
                { time: "Afternoon", activity: "Bump into fellow residents, discuss upcoming projects and Friday demo days" },
                { time: "Throughout", activity: "Flexible work time on your projects—AI, crypto, social AI, B2B SaaS, or content creation" },
                { time: "Evening", activity: "Sunset at Zen Beach with acro yoga and spontaneous dance parties" },
                { time: "Weekend", activity: "Community excursions exploring the island together" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 w-32">
                    <span className="text-cyan-500 font-medium">{item.time}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-lg md:text-xl text-cyan-800 font-light leading-relaxed">{item.activity}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-16 p-8 bg-gradient-to-br from-cyan-50 to-cyan-100/50 rounded-2xl"
            >
              <h3 className="text-2xl font-playfair text-cyan-900 mb-4">The Flow Advantage</h3>
              <p className="text-cyan-700/80 font-light leading-relaxed mb-4">
                We coordinate through a collaborative shared calendar and Telegram chat—featuring Flow, our community AI agent (a monkey spirit who helps everyone stay in sync and do their best work).
              </p>
              <p className="text-cyan-700/80 font-light leading-relaxed">
                Your best work comes from self-awareness and creating at the peak of your most unique ideas. That's the Flow philosophy.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Join Section */}
      <section className="py-32 bg-gradient-to-b from-white to-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-5xl md:text-6xl font-playfair font-light text-cyan-900 mb-8">
              Ready for Your Best Work?
            </h2>
            <div className="w-24 h-px bg-cyan-300 mx-auto mb-12"></div>
            <p className="text-xl text-cyan-700/80 mb-6 font-light leading-relaxed">
              Two months on an island with wellness at its core. A community of 50+ builders and creators. The most unbelievable excursion of your year.
            </p>
            <p className="text-lg text-cyan-600/70 mb-12 font-light italic">
              It's going to be absolutely epic.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <ShimmerButton className="px-12 py-4 text-lg font-light">
                Express Interest
              </ShimmerButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Past Residencies */}
      <section className="py-32 bg-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-playfair font-light text-cyan-900 mb-6 text-center">
              Previous Chapters
            </h2>
            <div className="w-24 h-px bg-cyan-300 mx-auto mb-20"></div>

            <div className="grid md:grid-cols-2 gap-12">
              {[
                { title: "Patagonia", link: "/patagonia", desc: "Where it all began" },
                { title: "Flow Phangan", link: "https://flowphangan.com", desc: "The foundation", external: true },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-100 to-cyan-200 p-12 h-64 flex flex-col justify-end transition-all duration-500 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/0 to-cyan-400/20 group-hover:from-cyan-300/30 group-hover:to-cyan-400/40 transition-all duration-500"></div>
                    <div className="relative z-10">
                      <h3 className="text-3xl font-playfair text-cyan-900 mb-2">{item.title}</h3>
                      <p className="text-cyan-700/70 font-light italic">{item.desc}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vibe OS Section */}
      <section className="relative">
        <Component />
      </section>

      <Footer />
    </div>
  );
};

export default Thailand;
