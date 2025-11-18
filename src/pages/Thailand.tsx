import { Footer } from "@/components/Footer";
import thailandHero from "@/assets/thailand-hero.png";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AnimatedWaves } from "@/components/ui/animated-waves";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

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
              <a href="/" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Home</a>
              <a href="/patagonia" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Patagonia</a>
              <a href="/form" className="block text-lg text-cyan-900 hover:text-cyan-600 transition-colors font-playfair">Apply</a>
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
              className="text-2xl md:text-4xl text-white font-playfair font-light tracking-wide"
              style={{ 
                textShadow: '0 0 30px rgba(255, 255, 255, 0.7), 0 2px 4px rgba(0, 0, 0, 0.3)' 
              }}
            >
              january 10 - march 10
            </p>
          </motion.div>
        </div>
        
        {/* Wavy Transition with Animation */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          {/* Wave Layer 1 */}
          <motion.svg
            className="absolute bottom-0 w-full"
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{
              transform: ["translateX(0px)", "translateX(-20px)", "translateX(0px)"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="rgba(236, 254, 255, 0.7)"/>
          </motion.svg>
          
          {/* Wave Layer 2 */}
          <motion.svg
            className="absolute bottom-0 w-full"
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{
              transform: ["translateX(-10px)", "translateX(10px)", "translateX(-10px)"],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path d="M0,70L48,74C96,78,192,86,288,82C384,78,480,62,576,56C672,50,768,54,864,66C960,78,1056,98,1152,94C1248,90,1344,62,1392,48L1440,34L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="rgba(207, 250, 254, 0.8)"/>
          </motion.svg>
          
          {/* Wave Layer 3 - Most opaque */}
          <motion.svg
            className="absolute bottom-0 w-full"
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{
              transform: ["translateX(5px)", "translateX(-15px)", "translateX(5px)"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path d="M0,58L48,64C96,70,192,82,288,78C384,74,480,54,576,50C672,46,768,58,864,68C960,78,1056,86,1152,82C1248,78,1344,62,1392,54L1440,46L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="#ecfeff"/>
          </motion.svg>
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
              <p className="text-xl md:text-2xl text-cyan-700/80 font-light italic">
                Where turquoise waters meet creative flow
              </p>
            </div>
          </motion.div>
        </div>
      </section>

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
              <p className="text-3xl md:text-4xl font-playfair font-light text-cyan-900 leading-relaxed">
                A place where builders, creatives, and explorers come together to prototype the future.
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

      {/* Experience Section */}
      <section className="py-32 bg-gradient-to-b from-cyan-50/30 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-5xl md:text-6xl font-playfair font-light text-cyan-900 mb-12">
              The Experience
            </h2>
            
            <div className="space-y-8 text-left">
              {[
                "Morning swims in crystalline waters",
                "Afternoon build sessions with world-class creators",
                "Evening conversations under palm trees",
                "A community that pushes you forward",
              ].map((text, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-150 transition-transform"></div>
                  <p className="text-xl md:text-2xl text-cyan-800 font-light">{text}</p>
                </motion.div>
              ))}
            </div>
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
              Join Us
            </h2>
            <div className="w-24 h-px bg-cyan-300 mx-auto mb-12"></div>
            <p className="text-xl text-cyan-700/80 mb-12 font-light leading-relaxed">
              Two months in paradise. A lifetime of connections.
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

      <AnimatedWaves />
      <Footer />
    </div>
  );
};

export default Thailand;
