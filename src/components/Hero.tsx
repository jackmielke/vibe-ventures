"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/lovable-uploads/42b2cf64-7fd2-4c4a-be6f-04034d11c372.png')"
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* Main Badge/Logo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12 relative"
        >
          {/* Badge Container */}
          <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20 max-w-sm mx-auto">
            {/* Orange dot */}
            <div className="absolute top-6 right-6 w-4 h-4 bg-orange-400 rounded-full shadow-lg"></div>
            
            {/* Main Title */}
            <h1 className="text-black text-2xl md:text-3xl font-bold mb-4 leading-tight">
              VIBE CODE<br />RESIDENCY
            </h1>
            
            {/* Mountain Icon/Graphic */}
            <div className="mb-6">
              <svg viewBox="0 0 120 60" className="w-24 h-12 mx-auto">
                <path 
                  d="M10 50 L30 20 L50 35 L70 15 L90 25 L110 50" 
                  stroke="black" 
                  strokeWidth="3" 
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            
            {/* Subtitle */}
            <div className="text-black/70 text-lg font-medium italic">
              Patagonia
            </div>
          </div>
        </motion.div>

        {/* Subtitle Text */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg md:text-xl lg:text-2xl text-white max-w-4xl mx-auto mb-3 md:mb-4 leading-relaxed font-medium"
        >
          Build at the edge of the known world...
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-sm md:text-base lg:text-lg text-white/90 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed"
        >
          10 residents. 30 days. A living lab for tech, courage, and collective magic.
        </motion.p>

        {/* Date and Location Info */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-sm text-white mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
            </span>
            October 18 - November 15, 2025
          </div>
          
          <div className="text-sm text-white/80">📍 San Martín de los Andes, Argentina</div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
        >
          <Button 
            variant="default" 
            size="lg" 
            className="text-lg px-8 py-4 h-auto bg-white text-black hover:bg-white/90 w-full sm:w-auto font-semibold" 
            onClick={() => window.location.href = '/form'}
          >
            Apply to Join
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4 h-auto border-white/30 text-white hover:bg-white/10 w-full sm:w-auto font-semibold" 
            onClick={() => window.location.href = '/founding-partners'}
          >
            Partner With Us
          </Button>
        </motion.div>

        {/* External Links */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-white/70">
            <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
              edgecity.live/patagonia →
            </a>
            <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
              devconnect.org →
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}