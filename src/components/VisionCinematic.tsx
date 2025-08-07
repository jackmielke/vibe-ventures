import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function VisionCinematic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);

  return (
    <div ref={containerRef} className="relative" data-section="vision">
      {/* Hero Scene - Mountain Manifesto */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <AuroraBackground className="absolute inset-0">
          <motion.div 
            className="absolute inset-0 opacity-20"
            style={{ y: y1, opacity }}
          >
            <img
              src="/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png"
              alt="Mountain landscape"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AuroraBackground>
        
        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Our Vision
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
            Where creators gather to push the boundaries of what's possible
          </p>
        </motion.div>
      </section>

      {/* Scene 1 - The Setting */}
      <section className="relative h-screen flex items-center bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              The Mountain Lab
            </h2>
            <p className="text-lg text-foreground/90 leading-relaxed">
              Join us in the beautiful mountain town of San Martín de los Andes, where we'll create a vibrant community of technical creators working on projects that push the boundaries of social AI and collective intelligence.
            </p>
            <p className="text-lg text-muted-foreground">
              This is not a retreat. Nor a structured conference. It's a <strong className="text-accent">living lab for the future of creation</strong>—an experiment in courage, collective intelligence, and nonlinear leaps.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl"></div>
            <img
              src="/lovable-uploads/0b689b9c-058e-4aa2-a2ae-69b83dce6c98.png"
              alt="Mountain setting"
              className="relative z-10 w-full h-96 object-cover rounded-2xl border border-primary/20"
            />
          </motion.div>
        </div>
      </section>

      {/* Scene 2 - The Community */}
      <section className="relative h-screen flex items-center">
        <AuroraBackground showRadialGradient={false} className="absolute inset-0 opacity-30">
          <div></div>
        </AuroraBackground>
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-gradient-to-l from-accent/20 to-secondary/20 rounded-2xl blur-xl"></div>
            <img
              src="/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png"
              alt="Community gathering"
              className="relative z-10 w-full h-96 object-cover rounded-2xl border border-accent/20"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Deep Connections
            </h2>
            <p className="text-lg text-foreground/90 leading-relaxed">
              Build meaningful relationships with like-minded builders who share your passion for creating the future. Many of our residents are part of the DevConnect ecosystem.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4">
                <div className="text-2xl mb-2">🤝</div>
                <h3 className="font-semibold text-sm">Meaningful Bonds</h3>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4">
                <div className="text-2xl mb-2">🌐</div>
                <h3 className="font-semibold text-sm">Global Network</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scene 3 - The Innovation */}
      <section className="relative h-screen flex items-center bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Social Tech Future
            </h2>
            <p className="text-lg text-foreground/90 leading-relaxed">
              Dive deep into AI and collective intelligence projects that matter. Build tools that enhance human connection and collaboration rather than replace it.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4">
                <div className="text-2xl mb-2">🚀</div>
                <h3 className="font-semibold text-sm">Cutting Edge</h3>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4">
                <div className="text-2xl mb-2">🧠</div>
                <h3 className="font-semibold text-sm">Collective Intelligence</h3>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-2xl blur-xl"></div>
            <img
              src="/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png"
              alt="Innovation workspace"
              className="relative z-10 w-full h-96 object-cover rounded-2xl border border-secondary/20"
            />
          </motion.div>
        </div>
      </section>

      {/* Scene 4 - The Magic */}
      <section className="relative h-screen flex items-center">
        <AuroraBackground className="absolute inset-0 opacity-40">
          <div></div>
        </AuroraBackground>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Magical Weird
              </span>
            </h2>
            <p className="text-xl text-foreground/90 leading-relaxed max-w-2xl mx-auto">
              Embrace the unexpected. In the mountains, away from the noise, something beautiful happens when creative minds collide with ambitious visions.
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative mx-auto w-fit"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent/30 to-primary/30 rounded-2xl blur-2xl"></div>
              <img
                src="/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png"
                alt="Magical mountain moments"
                className="relative z-10 w-full max-w-md h-64 object-cover rounded-2xl border border-primary/30"
              />
            </motion.div>
            <div className="text-4xl">✨</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}