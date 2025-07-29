"use client";

import { useEffect } from "react";
import { renderCanvas } from "@/components/ui/canvas";
import { Button } from "@/components/ui/button";

export function Hero() {
  useEffect(() => {
    renderCanvas();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas
        className="pointer-events-none absolute inset-0 z-0"
        id="canvas"
      ></canvas>
      
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-card/30 backdrop-blur-sm text-sm text-primary mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            October 18 - November 15, 2025
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Vibe Code
          </span>
          <br />
          <span className="text-foreground">Residency</span>
        </h1>

        <div className="text-xl md:text-2xl text-muted-foreground mb-4 font-light">
          Dream, Build, Share 🪄
        </div>

        <div className="text-lg md:text-xl text-foreground/80 mb-8">
          San Martín de los Andes, Argentina
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          A month-long coliving experience for builders, engineers, founders, and the magically weird focusing on social tech, collective intelligence, and technical vibe coding.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto">
            Apply Now
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
            Learn More
          </Button>
        </div>

        <div className="mt-12 text-sm text-muted-foreground">
          <a 
            href="https://www.edgecity.live/patagonia" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            edgecity.live/patagonia →
          </a>
        </div>
      </div>
    </section>
  );
}