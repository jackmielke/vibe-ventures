"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { useTheme } from "@/components/theme-provider";
import vibeLogo from "@/assets/vibe-logo.png";
import vibeLogoDark from "@/assets/vibe-logo-dark.png";
export function Hero() {
  const { theme } = useTheme();
  const isLightMode = theme === "light";
  
  // Preload both logo versions for instant theme switching
  useEffect(() => {
    const preloadLight = new Image();
    const preloadDark = new Image();
    preloadLight.src = vibeLogo;
    preloadDark.src = vibeLogoDark;
  }, []);
  
  return <AuroraBackground className="min-h-screen">
      <div className="relative z-10 flex flex-col px-4 max-w-5xl mx-auto pt-20 md:pt-28 lg:pt-32 pb-16">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, type: "spring" }}
          className="flex justify-center mb-6 md:mb-8"
        >
          <img 
            src={isLightMode ? vibeLogoDark : vibeLogo} 
            alt="Vibe Code Residency Logo" 
            className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-contain"
          />
        </motion.div>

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
          <span className={isLightMode ? "text-black" : "text-white"}>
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
      }} className="text-lg md:text-xl lg:text-2xl text-center text-foreground max-w-4xl mx-auto mb-3 md:mb-4 leading-relaxed font-medium">Build at the speed of intuition...</motion.p>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.8,
        duration: 1
      }} className="text-sm md:text-base lg:text-lg text-center text-muted-foreground max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed">15 residents. 30 days. A living lab for AI, community, crypto, and frontier vibes ⚡️</motion.p>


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
        }} className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-border/50 bg-muted/50 backdrop-blur-sm text-xs md:text-sm text-foreground mb-3 md:mb-4">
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
        }} className="text-xs md:text-sm text-muted-foreground">📍 San Martín de los Andes, Argentina</motion.div>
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
          <ShimmerButton 
            background="rgba(255, 255, 255, 1)"
            shimmerColor="#e5e7eb"
            borderRadius="0.5rem"
            shimmerDuration="3s"
            className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4 h-auto w-full sm:w-auto text-black border-border" 
            onClick={() => window.location.href = '/form'}
          >
            <span className="relative z-10 whitespace-pre-wrap text-center font-medium leading-none tracking-tight text-black">
              Apply to Join
            </span>
          </ShimmerButton>
          <Button variant="outline" size="lg" className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4 h-auto border-border text-foreground hover:bg-muted w-full sm:w-auto" onClick={() => window.location.href = '/sponsorship'}>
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
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 sm:gap-6 justify-center items-center text-xs md:text-sm text-muted-foreground">
            <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              edgecity.live/patagonia →
            </a>
            <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
              devconnect.org →
            </a>
            <div className="text-xs text-slate-500 cursor-pointer hover:text-green-400 transition-colors font-mono select-none" onClick={() => {
            // Immediate chaos mode
            const body = document.body;
            const originalOverflow = body.style.overflow;

            // Create glitch overlay
            const glitchOverlay = document.createElement('div');
            glitchOverlay.style.cssText = `
                  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; 
                  background: linear-gradient(45deg, rgba(0,255,0,0.1), rgba(255,0,255,0.1));
                  z-index: 9999; pointer-events: none;
                  animation: glitchPulse 0.1s infinite;
                `;

            // Add glitch animation
            const style = document.createElement('style');
            style.textContent = `
                  @keyframes glitchPulse {
                    0%, 100% { opacity: 0; transform: translateX(0); }
                    25% { opacity: 0.8; transform: translateX(-2px); }
                    50% { opacity: 0.3; transform: translateX(2px); }
                    75% { opacity: 0.9; transform: translateX(-1px); }
                  }
                  @keyframes chaosShake {
                    0%, 100% { transform: translateX(0) rotate(0deg); }
                    25% { transform: translateX(-5px) rotate(-1deg); }
                    50% { transform: translateX(5px) rotate(1deg); }
                    75% { transform: translateX(-3px) rotate(-0.5deg); }
                  }
                `;
            document.head.appendChild(style);
            document.body.appendChild(glitchOverlay);

            // Chaos mode on all elements
            document.body.style.animation = 'chaosShake 0.1s infinite';

            // Random messages
            const messages = ["🎭 CHAOS MODE ACTIVATED", "⚡ THE MATRIX HAS YOU", "🔥 WELCOME TO THE GLITCH", "🌪️ REALITY.EXE HAS STOPPED WORKING", "🎪 TRICKSTER ENERGY UNLEASHED", "🕳️ ENTERING THE VOID...", "🎮 KONAMI CODE STILL WORKS THO"];
            let messageIndex = 0;
            const showMessage = () => {
              const msgDiv = document.createElement('div');
              msgDiv.textContent = messages[messageIndex % messages.length];
              msgDiv.style.cssText = `
                    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
                    background: rgba(0,0,0,0.9); color: #00ff00; padding: 20px;
                    border: 2px solid #00ff00; font-family: monospace; font-size: 18px;
                    z-index: 10000; border-radius: 10px; text-align: center;
                    box-shadow: 0 0 20px #00ff00; animation: glitchPulse 0.2s infinite;
                  `;
              document.body.appendChild(msgDiv);
              setTimeout(() => msgDiv.remove(), 800);
              messageIndex++;
            };

            // Show messages rapidly
            const messageInterval = setInterval(showMessage, 900);

            // Color chaos
            const colors = ['hue-rotate(90deg)', 'hue-rotate(180deg)', 'hue-rotate(270deg)', 'invert(1)', 'contrast(200%)', 'saturate(300%)'];
            let colorIndex = 0;
            const colorInterval = setInterval(() => {
              document.body.style.filter = colors[colorIndex % colors.length];
              colorIndex++;
            }, 150);

            // Konami code still active
            const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
            let userInput = [];
            const handleKeydown = e => {
              userInput.push(e.keyCode);
              if (userInput.length > konamiCode.length) userInput.shift();
              if (JSON.stringify(userInput) === JSON.stringify(konamiCode)) {
                // MEGA CHAOS
                document.body.style.transform = 'rotate(180deg) scale(1.5)';
                setTimeout(() => {
                  const finalMsg = document.createElement('div');
                  finalMsg.textContent = "🎉 THE RESISTANCE THANKS YOU, DIGITAL WIZARD! 🎉";
                  finalMsg.style.cssText = `
                        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(180deg);
                        background: linear-gradient(45deg, #ff0080, #00ff80); color: white; padding: 30px;
                        font-family: monospace; font-size: 24px; font-weight: bold;
                        z-index: 10001; border-radius: 20px; text-align: center;
                        box-shadow: 0 0 50px rgba(255,0,128,0.8);
                      `;
                  document.body.appendChild(finalMsg);
                  setTimeout(() => finalMsg.remove(), 3000);
                }, 1000);
              }
            };
            document.addEventListener('keydown', handleKeydown);

            // Clean up after 5 seconds
            setTimeout(() => {
              clearInterval(messageInterval);
              clearInterval(colorInterval);
              document.removeEventListener('keydown', handleKeydown);
              document.body.style.animation = '';
              document.body.style.filter = '';
              document.body.style.transform = '';
              document.body.style.overflow = originalOverflow;
              glitchOverlay.remove();
              style.remove();
            }, 5000);
          }}>
              v2.1.3_beta
            </div>
          </div>
        </motion.div>
      </div>
    </AuroraBackground>;
}