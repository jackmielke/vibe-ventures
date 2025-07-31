"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function Hero() {
  return (
    <AuroraBackground className="min-h-screen">
      <div className="relative z-10 px-4 max-w-6xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2, duration: 0.8 }}
          className="hero-text mb-6 text-slate-900"
        >
          <span className="gradient-text font-extrabold">
            Vibe Code Residency
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.4, duration: 0.8 }}
          className="subtitle-text text-slate-800 max-w-4xl mx-auto mb-4 font-semibold"
        >
          Build at the edge of the known world...
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
        >
          10 residents. 30 days. A living lab for tech, courage, and collective magic.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-16 max-w-4xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/30 bg-gradient-to-br from-white/20 to-blue-50/30 backdrop-blur-lg">
            <img 
              src="/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png" 
              alt="A silhouette of a person holding holographic code against the dramatic Patagonian sunset" 
              className="w-full h-auto object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 via-transparent to-purple-400/5"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-300/10 via-transparent to-blue-400/10"></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mb-8 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/40 backdrop-blur-md border border-primary/30 text-primary font-semibold shadow-lg">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            October 18 - November 15, 2025
          </div>
          
          <div className="text-slate-700 font-medium text-lg">
            📍 San Martín de los Andes, Argentina
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
        >
          <Button 
            variant="default" 
            size="lg" 
            className="text-lg px-10 py-6 h-auto font-bold shadow-xl bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary border-0 text-white transform hover:scale-105 transition-all duration-300" 
            onClick={() => window.location.href = '/form'}
          >
            Apply to Join
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-10 py-6 h-auto font-bold bg-white/50 border-2 border-primary/30 text-slate-800 hover:bg-white/70 backdrop-blur-md shadow-lg transform hover:scale-105 transition-all duration-300" 
            onClick={() => window.location.href = '/founding-partners'}
          >
            Partner With Us
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1.4, duration: 0.8 }}
          className="text-sm text-slate-600 space-x-8 font-medium"
        >
          <a 
            href="https://www.edgecity.live/patagonia" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-primary transition-colors hover:underline decoration-2 underline-offset-4"
          >
            edgecity.live/patagonia →
          </a>
          <a 
            href="https://devconnect.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-primary transition-colors hover:underline decoration-2 underline-offset-4"
          >
            devconnect.org →
          </a>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}