"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

// Sparkle component for magical effects
const Sparkle = ({ delay = 0, x, y }: { delay?: number; x: string; y: string }) => (
  <motion.div
    className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-glow"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0, 1, 0], 
      scale: [0.5, 1.2, 0.5],
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
);

// Floating magical orbs
const MagicalOrb = ({ delay = 0, x, y, color }: { delay?: number; x: string; y: string; color: string }) => (
  <motion.div
    className={`absolute w-1 h-1 ${color} rounded-full blur-sm`}
    style={{ left: x, top: y }}
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: [0, 0.8, 0],
      y: [0, -20, 0],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
);

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/lovable-uploads/39c72db2-36d9-4cad-ab4c-212ddc29a7a3.png')",
          scale: 1.1,
        }}
        animate={{
          x: mousePosition.x * -0.01,
          y: mousePosition.y * -0.01,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />
      
      {/* Animated magical overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'var(--gradient-enchanted)',
          animation: 'glow-pulse 4s ease-in-out infinite',
        }}
      />
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Floating sparkles and orbs */}
      <Sparkle delay={0} x="10%" y="20%" />
      <Sparkle delay={1} x="90%" y="30%" />
      <Sparkle delay={2} x="20%" y="80%" />
      <Sparkle delay={1.5} x="80%" y="70%" />
      <Sparkle delay={0.5} x="50%" y="15%" />
      
      <MagicalOrb delay={0} x="15%" y="25%" color="bg-purple-400/60" />
      <MagicalOrb delay={2} x="85%" y="35%" color="bg-blue-400/60" />
      <MagicalOrb delay={1} x="30%" y="75%" color="bg-yellow-400/60" />
      <MagicalOrb delay={3} x="70%" y="65%" color="bg-pink-400/60" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* Main Title - Bold and Commanding */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8 text-center"
        >
          <motion.h1 
            className="font-sans text-white text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-wide"
            style={{
              textShadow: '0 0 20px hsl(45 100% 85% / 0.3), 0 0 40px hsl(45 100% 85% / 0.2)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="block">VIBE CODE</span>
            <span className="block">RESIDENCY</span>
          </motion.h1>
          
          <motion.div 
            className="font-sans text-white/85 text-2xl md:text-3xl lg:text-4xl font-light mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            Patagonia
          </motion.div>
        </motion.div>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1.2 }}
          className="font-sans text-xl md:text-2xl lg:text-3xl text-white/95 max-w-5xl mx-auto mb-6 leading-relaxed font-light"
        >
          What happens when you give a handful of bold, fully‑alive creators 30 days in Patagonia's shoulder season—on land that's always been a refuge for travelers—to build, dream, and stir good trouble?
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1.2 }}
          className="font-sans text-lg md:text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto mb-8 leading-relaxed font-medium"
        >
          You get a living lab for courage, tech, and audacious imagination.
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1.2 }}
          className="font-sans text-base md:text-lg lg:text-xl text-white/85 max-w-4xl mx-auto mb-12 leading-relaxed font-light italic"
        >
          We're calling in the ones who can't not create—<br />
          who thrive at the intersection of play, wild ideas, and collective magic.
        </motion.p>

        {/* Date and Location Info with Shimmer */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 1.2 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 bg-white/5 backdrop-blur-md text-sm text-white mb-4 relative overflow-hidden">
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut"
              }}
            />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-400"></span>
            </span>
            <span className="relative">October 18 - November 15, 2025</span>
          </div>
          
          <div className="font-sans text-sm text-white/80">📍 San Martín de los Andes, Argentina</div>
        </motion.div>

        {/* Artifact-style CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 1.2 }}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-8"
        >
          <motion.div
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 0 30px hsl(45 100% 70% / 0.4), 0 0 60px hsl(45 100% 70% / 0.2)",
            }}
            whileTap={{ scale: 0.98 }}
            className="relative group flex flex-col items-center"
          >
            <Button 
              variant="default" 
              size="lg" 
              className="relative text-lg px-12 py-5 h-auto font-sans font-bold w-full sm:w-auto
                bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 text-black rounded-2xl
                border border-yellow-300/40 shadow-lg hover:shadow-xl
                transition-all duration-300 overflow-hidden"
              onClick={() => window.location.href = '/form'}
            >
              <span className="relative z-10">Apply to Join</span>
              {/* Artifact shimmer on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: "-100%", skewX: -15 }}
                whileHover={{ x: "200%" }}
                transition={{ duration: 0.8 }}
              />
            </Button>
            <div className="text-sm text-white/70 mt-3 text-center font-sans">
              10 residents · 30 days · Applications open now
            </div>
          </motion.div>
          
          <motion.div
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 0 30px hsl(280 100% 70% / 0.3), 0 0 60px hsl(280 100% 70% / 0.15)",
            }}
            whileTap={{ scale: 0.98 }}
            className="relative group flex flex-col items-center"
          >
            <Button 
              variant="outline" 
              size="lg" 
              className="relative text-lg px-12 py-5 h-auto font-sans font-bold w-full sm:w-auto
                border-2 border-purple-400/60 text-white bg-purple-500/15 backdrop-blur-sm rounded-2xl
                hover:bg-purple-500/25 hover:border-purple-400/80 transition-all duration-300
                shadow-lg hover:shadow-xl overflow-hidden"
              onClick={() => window.location.href = '/founding-partners'}
            >
              <span className="relative z-10">Fuel the Experiment</span>
              {/* Artifact shimmer on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/25 to-transparent"
                initial={{ x: "-100%", skewX: -15 }}
                whileHover={{ x: "200%" }}
                transition={{ duration: 0.8 }}
              />
            </Button>
            <div className="text-sm text-white/70 mt-3 text-center font-sans">
              Partner or sponsor this residency
            </div>
          </motion.div>
        </motion.div>

        {/* External Links with Hover Effects */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 1.2 }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-white/70 font-sans">
            <motion.a 
              href="https://www.edgecity.live/patagonia" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="relative hover:text-yellow-400 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <span className="relative">
                edgecity.live/patagonia →
                <motion.div
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </motion.a>
            <motion.a 
              href="https://devconnect.org/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="relative hover:text-purple-400 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <span className="relative">
                devconnect.org →
                <motion.div
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}