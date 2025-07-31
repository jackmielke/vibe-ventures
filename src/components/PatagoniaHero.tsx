import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function PatagoniaHero() {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/e3c370d8-fc98-4b41-a87a-3dd1428afb41.png" 
          alt="Sweeping vista of Lake Lácar and the Andes mountains at dawn in San Martín de los Andes" 
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlays for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-twilight-navy/40 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-grey-dark/20 via-transparent to-stone-grey-dark/20"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white drop-shadow-2xl tracking-wide"
        >
          The Valley That Holds Us
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl text-white/90 font-medium mb-12 drop-shadow-lg tracking-wide"
        >
          San Martín de los Andes — Portal Residency, Oct–Nov 2025
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 cursor-pointer"
          onClick={scrollToNext}
        >
          <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors group">
            <span className="text-sm font-medium mb-2 tracking-wider">Explore Below</span>
            <ChevronDown 
              size={32} 
              className="animate-bounce group-hover:scale-110 transition-transform" 
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}