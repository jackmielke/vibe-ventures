"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { SimpleGallery } from "@/components/ui/simple-gallery";
import patagoniaEpic from "@/assets/patagonia-mountains-epic.jpg";
import patagoniaNight from "@/assets/patagonia-starry-night.jpg";
import patagoniaSunrise from "@/assets/patagonia-sunrise-lake.jpg";

export function Hero() {
  const epicImages = [patagoniaEpic, patagoniaNight, patagoniaSunrise];

  return (
    <AuroraBackground className="min-h-screen bg-black dark">
      <div className="relative z-10 flex flex-col px-4 max-w-5xl mx-auto pt-20 md:pt-28 lg:pt-32 pb-16">
        
        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.4,
        duration: 1
      }} className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight text-center">
          <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
            <a 
              href="https://www.edgecity.live/patagonia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="italic font-black hover:scale-105 transition-transform duration-300 hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              Edge
            </a>{" "}
            Code Residency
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
      }} className="text-lg md:text-xl lg:text-2xl text-center text-white max-w-4xl mx-auto mb-3 md:mb-4 leading-relaxed font-medium">Build at the edge of the known world...</motion.p>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.8,
        duration: 1
      }} className="text-sm md:text-base lg:text-lg text-center text-slate-300 max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed">
          10 residents. 30 days. A living lab for tech, courage, and collective magic.
        </motion.p>

        <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        delay: 1.2,
        duration: 1
      }} className="mb-8 md:mb-12 max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50 shadow-blue-500/10">
            <SimpleGallery 
              images={epicImages} 
              autoplay={true} 
              interval={4000}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none"></div>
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
      }} className="mb-4 md:mb-6 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.1,
          duration: 1
        }} className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-xs md:text-sm text-white mb-3 md:mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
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
        }} className="text-xs md:text-sm text-slate-400">📍 San Martín de los Andes, Argentina</motion.div>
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
      }} className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-6 md:mb-8">
          <Button variant="default" size="lg" className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4 h-auto bg-white text-black hover:bg-slate-200 w-full sm:w-auto" onClick={() => window.location.href = '/form'}>
            Apply to Join
          </Button>
          <Button variant="outline" size="lg" className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4 h-auto border-white/30 text-white hover:bg-white/10 w-full sm:w-auto" onClick={() => window.location.href = '/founding-partners'}>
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
      }} className="text-center">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 sm:gap-6 justify-center items-center text-xs md:text-sm text-slate-400">
            <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              edgecity.live/patagonia →
            </a>
            <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
              devconnect.org →
            </a>
          </div>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}