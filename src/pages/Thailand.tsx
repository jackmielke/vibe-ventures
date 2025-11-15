import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import thailandHero from "@/assets/thailand-hero.png";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { motion } from "framer-motion";

const Thailand = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-cyan-100">
      <Navigation />
      
      {/* Hero Section with Fading Background */}
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-32 md:pt-48">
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
        
        {/* Wavy Transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="#ecfeff"/>
          </svg>
        </div>
      </section>

      {/* Location Map Section */}
      <section className="py-24 bg-gradient-to-b from-cyan-50 to-cyan-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="relative bg-gradient-to-br from-cyan-300 to-cyan-500 rounded-3xl shadow-2xl p-16 overflow-hidden">
              {/* Decorative waves in background */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="400" cy="300" r="200" stroke="white" strokeWidth="2" fill="none" opacity="0.3"/>
                  <circle cx="400" cy="300" r="250" stroke="white" strokeWidth="2" fill="none" opacity="0.2"/>
                  <circle cx="400" cy="300" r="300" stroke="white" strokeWidth="2" fill="none" opacity="0.1"/>
                </svg>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-5xl md:text-6xl font-playfair text-white mb-4 font-medium"
                    style={{ textShadow: '0 0 30px rgba(255, 255, 255, 0.5)' }}>
                  Koh Phangan
                </h3>
                <p className="text-2xl md:text-3xl text-white/90 font-playfair font-light">
                  Jan 10 - Mar 10
                </p>
              </div>
            </div>
            
            <p className="mt-12 text-xl text-cyan-700 max-w-2xl mx-auto leading-relaxed">
              A tropical paradise where turquoise waters meet lush mountains. The perfect setting for building, creating, and connecting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-cyan-900">What We Do</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto">
              This is where the next chapter gets built.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "Collaborative AI Tools", description: "Build with cutting-edge AI tools alongside fellow creators" },
              { title: "Vibe Coding", description: "Code in flow state with a community that gets it" },
              { title: "Prototyping Apps", description: "Turn ideas into reality with hands-on support" },
              { title: "Shared Knowledge", description: "Learn from and teach others in real-time" },
              { title: "Real Projects", description: "Ship actual products built by real people" },
              { title: "Tech in Motion", description: "Experience technology as a living, breathing practice" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-semibold mb-4 text-cyan-800">{item.title}</h3>
                <p className="text-cyan-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Feed Section */}
      <section className="py-24 bg-gradient-to-b from-cyan-50 to-cyan-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-cyan-900">What We're Building</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto">
              A live stream of projects, prototypes, and creative experiments from the community.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/60 backdrop-blur-sm p-12 rounded-2xl shadow-lg border border-cyan-200 text-center">
              <p className="text-lg text-cyan-700">Portfolio feed coming soon...</p>
              <p className="text-cyan-600 mt-4">Dynamic project showcase with photos, highlights, and real-time updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Arcade Section */}
      <section className="py-24 bg-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-cyan-900">The Arcade</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto mb-8">
              Explore experimental builds, 3D avatars, and interactive experiences.
            </p>
            <Button 
              variant="outline" 
              size="lg"
              className="border-cyan-300 text-cyan-700 hover:bg-cyan-50"
            >
              Enter the Arcade
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-24 bg-gradient-to-b from-cyan-100 to-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-5xl font-bold mb-6 text-cyan-900">Join Us in Thailand</h2>
            <p className="text-xl text-cyan-700 mb-8">
              Be part of the next chapter. Connect with builders, creators, and visionaries.
            </p>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-cyan-200 mb-8">
              <p className="text-lg text-cyan-800 mb-2">📅 January 10th - March 10th</p>
              <p className="text-cyan-600">Applications opening soon</p>
            </div>

            <ShimmerButton className="px-8 py-6 text-lg">
              Express Interest
            </ShimmerButton>
          </motion.div>
        </div>
      </section>

      {/* Past Residencies Section */}
      <section className="py-24 bg-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-cyan-900">Past Residencies</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto">
              A sense of continuity and momentum.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.a
              href="/patagonia"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-cyan-200 hover:shadow-xl transition-all hover:scale-105"
            >
              <h3 className="text-2xl font-semibold mb-4 text-cyan-800">Patagonia</h3>
              <p className="text-cyan-600">Explore our Patagonia residency</p>
            </motion.a>

            <motion.a
              href="https://flowphangan.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-cyan-200 hover:shadow-xl transition-all hover:scale-105"
            >
              <h3 className="text-2xl font-semibold mb-4 text-cyan-800">Flow Phangan</h3>
              <p className="text-cyan-600">Visit Flow Phangan →</p>
            </motion.a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Thailand;
