"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function Hero() {
  return (
    <AuroraBackground className="min-h-screen bg-white">
      <div className="relative z-10 px-4 max-w-5xl mx-auto pt-20 md:pt-24">
        
        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.4,
        duration: 1
      }} className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center">
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Vibe Code Residency
          </span>
        </motion.h1>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.6,
        duration: 1
      }} className="text-xl md:text-2xl text-center text-foreground max-w-4xl mx-auto mb-4 leading-relaxed font-medium">Build at the edge of the known world...</motion.p>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.8,
        duration: 1
      }} className="text-base md:text-lg text-center text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
          10 residents. 30 days. A living lab for tech, courage, and collective magic.
        </motion.p>

        <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        delay: 1.0,
        duration: 1
      }} className="mb-12 max-w-2xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
            <img src="/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png" alt="A silhouette of a person holding holographic code against the dramatic Patagonian sunset" className="w-full h-auto object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
          </div>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 1.0,
        duration: 1
      }} className="mb-6 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.1,
          duration: 1
        }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm text-sm text-primary mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            October 18 - November 15, 2025
          </motion.div>
          
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.2,
          duration: 1
        }} className="text-sm text-muted-foreground">📍 San Martín de los Andes, Argentina</motion.div>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 1.3,
        duration: 1
      }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => window.location.href = '/form'}>
            Apply to Join
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto border-primary/20 text-primary hover:bg-primary/5" onClick={() => window.location.href = '/founding-partners'}>
            Partner With Us
          </Button>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 1.4,
        duration: 1
      }} className="mt-12 text-center">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center text-sm text-muted-foreground">
            <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              edgecity.live/patagonia →
            </a>
            <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              devconnect.org →
            </a>
          </div>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}