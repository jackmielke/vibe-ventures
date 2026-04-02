import { Suspense, useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, Float, ContactShadows, Stars } from "@react-three/drei";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import * as THREE from "three";

// Shared mouse ref across the component
const mousePosition = { x: 0, y: 0 };

function VibeyMiniModel() {
  const { scene } = useGLTF("/models/vibey.glb");
  const groupRef = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(), [scene]);
  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Mouse-driven look direction
    const targetRotY = (mousePosition.x - 0.5) * 1.0;
    const targetRotX = (mousePosition.y - 0.5) * 0.4;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetRotX,
      0.04
    );

    // Gentle float
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

function SpaceScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#93c5fd" />
      <directionalLight position={[-3, 3, -3]} intensity={0.4} color="#60a5fa" />
      <pointLight position={[0, -2, 3]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[2, 2, -2]} intensity={0.3} color="#a78bfa" />
      <Stars radius={80} depth={60} count={1500} factor={4} saturation={0.2} fade speed={0.8} />
      <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.4}>
        <VibeyMiniModel />
      </Float>
      <ContactShadows position={[0, -1.5, 0]} opacity={0.2} scale={8} blur={3} color="#3b82f6" />
      <Environment preset="night" />
      <fog attach="fog" args={["#050a18", 5, 25]} />
    </>
  );
}

export function VibeyTeaser() {
  const containerRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mousePosition.x = (e.clientX - rect.left) / rect.width;
    mousePosition.y = (e.clientY - rect.top) / rect.height;
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      ref={containerRef}
      className="py-20 px-6 text-white relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #050a18 0%, #0c1a3a 40%, #0a0f1e 100%)" }}
    >
      {/* Subtle star glow spots */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-10 right-1/3 w-48 h-48 bg-indigo-500/5 rounded-full blur-[80px]" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* 3D Model in space */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-white/5"
            style={{ background: "radial-gradient(ellipse at center, #0c1a3a 0%, #050a18 70%)" }}
          >
            <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <SpaceScene />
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
            <p className="text-xs uppercase tracking-[0.3em] text-blue-400/60 mb-3 font-mono">
              Community AI
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
              Meet Vibey
            </h2>
            <p className="text-lg text-white/55 leading-relaxed mb-6">
              Our community's AI brain. Vibey remembers every conversation, 
              connects people who should meet, and helps you navigate the village. 
              Think of it as a community companion that actually gets you.
            </p>
            <p className="text-sm text-white/30 mb-6 italic">
              Move your mouse around - Vibey's watching 👀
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
