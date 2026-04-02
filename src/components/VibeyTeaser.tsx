import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Float, ContactShadows } from "@react-three/drei";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import * as THREE from "three";

function VibeyMiniModel() {
  const { scene } = useGLTF("/models/vibey.glb");
  const groupRef = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(), [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += delta * 0.25;
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

export function VibeyTeaser() {
  return (
    <section className="py-20 px-6 bg-[#1a1a2e] text-white relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/30 via-transparent to-purple-950/20" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* 3D Model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[320px] md:h-[400px] rounded-2xl overflow-hidden bg-black/30 border border-white/10"
          >
            <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[3, 4, 3]} intensity={1} color="#a3f7bf" />
                <pointLight position={[-2, 1, 2]} intensity={0.6} color="#c084fc" />
                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
                  <VibeyMiniModel />
                </Float>
                <ContactShadows position={[0, -1.5, 0]} opacity={0.3} scale={8} blur={2} />
                <Environment preset="night" />
                <fog attach="fog" args={["#1a1a2e", 4, 15]} />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/60 mb-3 font-mono">
              Community AI
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
              Meet Vibey
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-6">
              Our community's AI brain. Vibey remembers every conversation, 
              connects people who should meet, and helps you navigate the village. 
              Think of it as a community companion that actually gets you.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://t.me/vibey_ai_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold text-sm uppercase tracking-wide hover:bg-white/90 transition-all rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on Telegram
              </a>
              <Link
                to="/vibey"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/80 font-bold text-sm uppercase tracking-wide hover:bg-white/10 transition-all rounded-sm"
              >
                Explore 3D World
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

useGLTF.preload("/models/vibey.glb");
