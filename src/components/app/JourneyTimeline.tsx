import { motion } from "framer-motion";

const JourneyTimeline = () => {
  return (
    <div className="min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Our Journey</h1>
        <p className="text-white/60 mt-2">Two paths converging into one movement</p>
      </div>

      {/* Mobile Tree Layout - Optimized */}
      <div className="md:hidden relative px-2">
        {/* Two Branches Side by Side */}
        <div className="flex gap-2 mb-6">
          {/* Jack's Path - Left */}
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-accent/20 border-2 border-accent p-3 rounded-lg mb-3">
              <span className="text-accent font-black text-xs uppercase block mb-1">Jack's Path</span>
            </div>
            
            {/* Jack's timeline items */}
            <div className="space-y-3 border-l-2 border-accent/50 pl-3 ml-3">
              <div className="relative">
                <div className="absolute -left-[17px] w-3 h-3 rounded-full bg-accent" />
                <span className="text-accent font-bold text-[10px] uppercase">2024</span>
                <h4 className="text-sm font-black text-white uppercase leading-tight">Edge City Denver</h4>
                <p className="text-white/50 text-[10px]">Pop-up city magic</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[17px] w-3 h-3 rounded-full bg-accent" />
                <span className="text-accent font-bold text-[10px] uppercase">2024</span>
                <h4 className="text-sm font-black text-white uppercase leading-tight">Edge City Lanna</h4>
                <p className="text-white/50 text-[10px]">Chiang Mai community</p>
              </div>
            </div>
          </motion.div>

          {/* Mariella's Path - Right */}
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="bg-secondary/20 border-2 border-secondary p-3 rounded-lg mb-3">
              <span className="text-secondary font-black text-xs uppercase block mb-1">Mariella's Path</span>
            </div>
            
            {/* Mariella's timeline items */}
            <div className="space-y-3 border-r-2 border-secondary/50 pr-3 mr-3 text-right">
              <div className="relative">
                <div className="absolute -right-[17px] w-3 h-3 rounded-full bg-secondary" />
                <span className="text-secondary font-bold text-[10px] uppercase">2025</span>
                <h4 className="text-sm font-black text-white uppercase leading-tight">Edge City Austin</h4>
                <p className="text-white/50 text-[10px]">Builder roots</p>
              </div>
              <div className="relative">
                <div className="absolute -right-[17px] w-3 h-3 rounded-full bg-secondary" />
                <span className="text-secondary font-bold text-[10px] uppercase">2024-25</span>
                <h4 className="text-sm font-black text-white uppercase leading-tight">Epic Adventures</h4>
                <p className="text-white/50 text-[10px]">Building worldwide</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Convergence Point */}
        <motion.div 
          className="relative py-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* Connecting lines to center */}
          <div className="absolute top-0 left-1/4 right-1/4 h-4 border-l-2 border-r-2 border-t-2 border-white/30 rounded-t-lg" />
          
          <div className="text-center pt-6">
            <div className="inline-block px-4 py-2 bg-white text-black font-black text-sm uppercase tracking-wide mb-2">
              May 2025
            </div>
            <h3 className="text-xl font-black text-white uppercase">
              Edge Esmeralda
            </h3>
            <p className="text-white/60 text-xs mt-1">
              Paths cross. A shared vision emerges.
            </p>
          </div>
        </motion.div>

        {/* Post-Convergence Timeline - Mobile */}
        <div className="border-l-2 border-white/30 ml-[50%] pl-4 space-y-6 py-4">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="absolute -left-[21px] w-4 h-4 rounded-full bg-primary border-2 border-white" />
            <span className="inline-block px-2 py-1 bg-primary text-white font-black text-[10px] uppercase mb-1">Nov 2025</span>
            <h4 className="text-sm font-black text-white uppercase">Patagonia Residency</h4>
            <p className="text-white/50 text-[10px]">First Vibe Code Residency</p>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="absolute -left-[21px] w-4 h-4 rounded-full bg-gradient-to-r from-accent to-secondary border-2 border-white" />
            <span className="inline-block px-2 py-1 bg-gradient-to-r from-accent to-secondary text-black font-black text-[10px] uppercase mb-1">2026</span>
            <h4 className="text-sm font-black text-white uppercase">Vibe Ventures is Born</h4>
            <p className="text-white/50 text-[10px]">Thailand & Edge Esmeralda 2026</p>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="absolute -left-[21px] w-4 h-4 rounded-full bg-white/20 border-2 border-white/40" />
            <span className="inline-block px-2 py-1 bg-white/20 text-white font-black text-[10px] uppercase border border-white/40 mb-1">Future</span>
            <h4 className="text-sm font-black text-white uppercase">Global Expansion</h4>
            <p className="text-white/50 text-[10px]">Portugal, Japan & beyond</p>
          </motion.div>
        </div>
      </div>

      {/* Desktop Tree Layout */}
      <div className="hidden md:block relative h-[700px] max-w-5xl mx-auto">
        {/* SVG Tree Structure */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet">
          {/* Jack's branch - left side */}
          <motion.path 
            d="M 200 50 C 200 150, 200 200, 350 300 C 420 340, 480 320, 500 320" 
            stroke="hsl(var(--accent))" 
            strokeWidth="4" 
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          
          {/* Mariella's branch - right side */}
          <motion.path 
            d="M 800 50 C 800 150, 800 200, 650 300 C 580 340, 520 320, 500 320" 
            stroke="hsl(var(--secondary))" 
            strokeWidth="4" 
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
          />
          
          {/* Jack's path nodes */}
          <motion.circle cx="200" cy="50" r="10" fill="hsl(var(--accent))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} />
          <motion.circle cx="200" cy="140" r="10" fill="hsl(var(--accent))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} />
          
          {/* Mariella's path nodes */}
          <motion.circle cx="800" cy="50" r="10" fill="hsl(var(--secondary))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} />
          <motion.circle cx="800" cy="140" r="10" fill="hsl(var(--secondary))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.7 }} />

          {/* Convergence point */}
          <motion.circle cx="500" cy="320" r="16" fill="white" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, type: "spring" }} />
          
          {/* Main trunk after convergence */}
          <motion.path d="M 500 340 L 500 650" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeInOut", delay: 1 }} />
          
          {/* Post-convergence nodes */}
          <motion.circle cx="500" cy="440" r="10" fill="hsl(var(--primary))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }} />
          <motion.circle cx="500" cy="540" r="10" fill="hsl(var(--accent))" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 }} />
          <motion.circle cx="500" cy="640" r="10" fill="white" fillOpacity="0.6" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.6 }} />
        </svg>

        {/* Content Labels - Jack's Path */}
        <motion.div className="absolute left-0 top-0 w-[200px]" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="inline-block px-3 py-1 bg-accent text-black font-black text-sm uppercase tracking-wide mb-4">
            Jack's Path
          </div>
          <div className="space-y-8 pl-2">
            <div>
              <span className="text-accent font-bold text-xs uppercase">2024</span>
              <h4 className="text-lg font-black text-white uppercase">Edge City Denver</h4>
              <p className="text-white/50 text-xs">Pop-up city magic begins</p>
            </div>
            <div>
              <span className="text-accent font-bold text-xs uppercase">2024</span>
              <h4 className="text-lg font-black text-white uppercase">Edge City Lanna</h4>
              <p className="text-white/50 text-xs">Chiang Mai community</p>
            </div>
          </div>
        </motion.div>

        {/* Content Labels - Mariella's Path */}
        <motion.div className="absolute right-0 top-0 w-[200px] text-right" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <div className="inline-block px-3 py-1 bg-secondary text-black font-black text-sm uppercase tracking-wide mb-4">
            Mariella's Path
          </div>
          <div className="space-y-8 pr-2">
            <div>
              <span className="text-secondary font-bold text-xs uppercase">2025</span>
              <h4 className="text-lg font-black text-white uppercase">Edge City Austin</h4>
              <p className="text-white/50 text-xs">Builder roots in Texas</p>
            </div>
            <div>
              <span className="text-secondary font-bold text-xs uppercase">2024-25</span>
              <h4 className="text-lg font-black text-white uppercase">Epic Adventures</h4>
              <p className="text-white/50 text-xs">Building & traveling worldwide</p>
            </div>
          </div>
        </motion.div>

        {/* Convergence Label */}
        <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ top: '280px' }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 }}>
          <div className="inline-block px-6 py-3 bg-white text-black font-black text-xl uppercase tracking-wide">
            May 2025
          </div>
          <h3 className="text-3xl font-black text-white uppercase mt-3">
            Edge Esmeralda
          </h3>
          <p className="text-white/60 mt-1 text-sm max-w-xs mx-auto">
            Paths cross in Healdsburg, CA. A shared vision emerges.
          </p>
        </motion.div>

        {/* Post-Convergence Labels */}
        <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ top: '420px' }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.2 }}>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-primary text-white font-black text-xs uppercase">Nov 2025</span>
              <h4 className="text-lg font-black text-white uppercase mt-1">Patagonia Residency</h4>
              <p className="text-white/50 text-xs">First Vibe Code Residency</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ top: '520px' }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.4 }}>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-accent to-secondary text-black font-black text-xs uppercase">2026</span>
              <h4 className="text-lg font-black text-white uppercase mt-1">Vibe Ventures is Born</h4>
              <p className="text-white/50 text-xs">Thailand & Edge Esmeralda 2026</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ top: '620px' }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.6 }}>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-white/20 text-white font-black text-xs uppercase border border-white/40">Future</span>
              <h4 className="text-lg font-black text-white uppercase mt-1">Global Expansion</h4>
              <p className="text-white/50 text-xs">Portugal, Japan & beyond</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default JourneyTimeline;
