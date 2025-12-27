"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

// SVG Displacement Filter Component with dramatic animation
const WavyFilter = () => {
  const [seed, setSeed] = useState(42);
  const [scale, setScale] = useState(25);
  
  useEffect(() => {
    let animationId: number;
    let time = 0;
    
    const animate = () => {
      time += 0.02;
      // Animate seed for morphing effect
      setSeed(Math.floor(42 + Math.sin(time * 0.5) * 20));
      // Animate scale for breathing effect
      setScale(25 + Math.sin(time) * 12);
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <svg className="absolute w-0 h-0" aria-hidden="true">
      <defs>
        <filter id="wavy-displacement" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.008 0.012"
            numOctaves="3"
            seed={seed}
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              values="0.008 0.012;0.015 0.02;0.008 0.012"
              dur="8s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="wavy-strong" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006"
            numOctaves="4"
            seed={seed}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale * 1.5}
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </defs>
    </svg>
  );
};

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  const [isAnimated, setIsAnimated] = useState(false);

  return (
    <main>
      <WavyFilter />
      <div
        className={cn(
          "relative flex flex-col h-[100vh] items-center justify-center bg-background text-foreground transition-bg",
          className
        )}
        {...props}
      >
        {/* GIF Background Layer with Wavy Effect */}
        <AnimatePresence>
          {isAnimated && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-0"
              style={{ filter: 'url(#wavy-displacement)' }}
            >
              <img
                src="/images/aurora-animated.gif"
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-background/30" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Original Aurora Effect with Wavy Distortion */}
        <motion.div 
          className="absolute inset-0 overflow-hidden"
          style={{ filter: 'url(#wavy-strong)' }}
          animate={{ opacity: isAnimated ? 0 : 1 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className={cn(
              `
            [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
            [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--blue-500)_10%,var(--indigo-300)_15%,var(--blue-300)_20%,var(--violet-200)_25%,var(--blue-400)_30%)]
            [background-image:var(--white-gradient),var(--aurora)]
            dark:[background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[10px] invert dark:invert-0
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] 
            after:dark:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:200%,_100%] 
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference
            pointer-events-none
            absolute -inset-[10px] opacity-50 will-change-transform`,

              showRadialGradient &&
                `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,var(--transparent)_70%)]`
            )}
          ></div>
        </motion.div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsAnimated(!isAnimated)}
          className="absolute bottom-6 right-6 z-50 p-3 rounded-full bg-background/20 backdrop-blur-md border border-border/30 text-foreground/60 hover:text-foreground hover:bg-background/40 transition-all duration-300 group"
          aria-label={isAnimated ? "Pause background animation" : "Play background animation"}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isAnimated ? 0 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isAnimated ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </motion.div>
        </button>

        {children}
      </div>
    </main>
  );
};