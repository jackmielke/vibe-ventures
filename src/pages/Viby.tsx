import { useState, useRef, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, ContactShadows, Float, Html } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import gsap from "gsap";

// ─── Shared Viby Model ───
function VibyModel({
  mouseRef,
  mode,
  scrollY,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  mode: string;
  scrollY: number;
}) {
  const { scene } = useGLTF("/models/vibey.glb");
  const groupRef = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(), [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    if (mode === "hero") {
      // Slow majestic rotation
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    } else if (mode === "companion") {
      // Follow scroll position
      const targetY = -scrollY * 0.003;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
      groupRef.current.rotation.y += delta * 0.3;
    } else if (mode === "intro") {
      // Reactive to mouse
      const targetRotY = (mouseRef.current.x / window.innerWidth - 0.5) * 1.2;
      const targetRotX = (mouseRef.current.y / window.innerHeight - 0.5) * 0.6;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      // Gentle bob
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.1;
    } else if (mode === "easter") {
      // Idle fidget - quick little movements
      groupRef.current.rotation.y = Math.sin(t * 0.7) * 0.3;
      groupRef.current.rotation.z = Math.sin(t * 1.1) * 0.05;
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.08;
      groupRef.current.position.x = Math.sin(t * 0.9) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={mode === "easter" ? 0.6 : 1}>
      <primitive object={cloned} />
    </group>
  );
}

// ─── Scene wrapper per mode ───
function HeroScene({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a3f7bf" />
      <directionalLight position={[-3, 3, -3]} intensity={0.6} color="#6ee7b7" />
      <pointLight position={[0, -2, 3]} intensity={0.8} color="#34d399" />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <VibyModel mouseRef={mouseRef} mode="hero" scrollY={0} />
      </Float>
      <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} />
      <Environment preset="night" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      <fog attach="fog" args={["#0a0a0a", 5, 20]} />
    </>
  );
}

function CompanionScene({
  mouseRef,
  scrollY,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollY: number;
}) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 3]} intensity={1} color="#93c5fd" />
      <pointLight position={[-2, 1, 2]} intensity={0.6} color="#60a5fa" />
      <VibyModel mouseRef={mouseRef} mode="companion" scrollY={scrollY} />
      <ContactShadows position={[0, -1.5, 0]} opacity={0.3} scale={8} blur={2.5} />
      <Environment preset="city" />
      <fog attach="fog" args={["#0f172a", 4, 18]} />
    </>
  );
}

function IntroScene({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#fbbf24" />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#f97316" />
      <spotLight position={[0, 5, 0]} angle={0.3} penumbra={1} intensity={1} color="#fcd34d" />
      <VibyModel mouseRef={mouseRef} mode="intro" scrollY={0} />
      <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={1.5} />
      <Environment preset="sunset" />
      <fog attach="fog" args={["#1a0a00", 5, 25]} />
    </>
  );
}

function EasterScene({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 3]} intensity={0.8} color="#c084fc" />
      <pointLight position={[0, 0, 3]} intensity={1} color="#e879f9" distance={8} />
      <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
        <VibyModel mouseRef={mouseRef} mode="easter" scrollY={0} />
      </Float>
      <Environment preset="warehouse" />
      <fog attach="fog" args={["#0d0015", 3, 15]} />
    </>
  );
}

// ─── Demo configs ───
const DEMOS = [
  {
    id: "hero",
    label: "Centerpiece",
    icon: "🌟",
    title: "Meet Vibey",
    subtitle: "Our AI community companion. Always watching, always vibing.",
    description: "Vibey lives at the heart of Edge Esmeralda - a symbol of what happens when builders, AI, and nature come together.",
    bg: "from-emerald-950/80 via-black to-black",
  },
  {
    id: "companion",
    label: "Companion",
    icon: "🫧",
    title: "Vibey Follows You",
    subtitle: "Scroll down. Vibey comes along for the ride.",
    description: "Imagine an AI companion that follows your journey through the village - from morning breathwork to midnight demos.",
    bg: "from-blue-950/80 via-black to-black",
  },
  {
    id: "intro",
    label: "Interactive",
    icon: "✨",
    title: "Move Your Mouse",
    subtitle: "Vibey tracks your every move. Try it.",
    description: "Reactive, responsive, alive. This is what AI feels like when it's designed to connect, not just compute.",
    bg: "from-amber-950/80 via-black to-black",
  },
  {
    id: "easter",
    label: "Easter Egg",
    icon: "🥚",
    title: "Shhh...",
    subtitle: "You found Vibey's secret mode.",
    description: "Some things at Edge Esmeralda you have to discover for yourself. This is one of them.",
    bg: "from-purple-950/80 via-black to-black",
  },
];

// ─── Companion scroll content ───
function CompanionContent() {
  const sections = [
    { title: "Week 1: Protocols for Flourishing", text: "Health, Longevity, Consciousness, Wellbeing", emoji: "🧬" },
    { title: "Week 2: Intelligence & Autonomy", text: "AI, Governance, Coordination, Privacy", emoji: "🤖" },
    { title: "Week 3: Emergent Futures", text: "Art & Culture, Creative AI, Spatial Computing", emoji: "🎨" },
    { title: "Week 4: Environments of Tomorrow", text: "New Urbanism, Education, Energy & Climate", emoji: "🌱" },
  ];

  return (
    <div className="absolute inset-0 overflow-y-auto z-10 pointer-events-auto">
      <div className="h-[60vh]" /> {/* spacer for initial view */}
      {sections.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`max-w-sm mx-auto mb-32 ${i % 2 === 0 ? "mr-auto ml-8 md:ml-16" : "ml-auto mr-8 md:mr-16"}`}
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <span className="text-4xl mb-3 block">{s.emoji}</span>
            <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
            <p className="text-white/60">{s.text}</p>
          </div>
        </motion.div>
      ))}
      <div className="h-[40vh]" /> {/* trailing spacer */}
    </div>
  );
}

// ─── Main Page ───
export default function Vibey() {
  const [activeDemo, setActiveDemo] = useState("hero");
  const mouseRef = useRef({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Track scroll for companion mode
  useEffect(() => {
    if (activeDemo !== "companion") return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const handleScroll = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [activeDemo]);

  const currentDemo = DEMOS.find((d) => d.id === activeDemo)!;

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative">
      {/* Background gradient per mode */}
      <div className={`absolute inset-0 bg-gradient-to-b ${currentDemo.bg} transition-all duration-1000 z-0`} />

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-10">
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <AnimatePresence>
              {activeDemo === "hero" && <HeroScene mouseRef={mouseRef} />}
              {activeDemo === "companion" && <CompanionScene mouseRef={mouseRef} scrollY={scrollY} />}
              {activeDemo === "intro" && <IntroScene mouseRef={mouseRef} />}
              {activeDemo === "easter" && <EasterScene mouseRef={mouseRef} />}
            </AnimatePresence>
          </Suspense>
        </Canvas>
      </div>

      {/* Companion scrollable content */}
      {activeDemo === "companion" && (
        <div ref={scrollContainerRef} className="absolute inset-0 z-20 overflow-y-auto">
          <CompanionContent />
        </div>
      )}

      {/* Text overlay */}
      <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-6 md:p-12">
        {/* Top - Title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDemo}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <motion.p
              className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2 font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Vibey × Edge Esmeralda
            </motion.p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-3 tracking-tight">
              {currentDemo.title}
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-4">
              {currentDemo.subtitle}
            </p>
            <p className="text-sm text-white/40 max-w-md leading-relaxed">
              {currentDemo.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Bottom - Tab navigation */}
        <div className="pointer-events-auto">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
            {DEMOS.map((demo) => (
              <button
                key={demo.id}
                onClick={() => {
                  setActiveDemo(demo.id);
                  setScrollY(0);
                }}
                className={`
                  group relative px-4 py-2.5 md:px-5 md:py-3 rounded-xl text-sm font-semibold
                  transition-all duration-300 backdrop-blur-md border
                  ${
                    activeDemo === demo.id
                      ? "bg-white/15 border-white/30 text-white shadow-lg shadow-white/5"
                      : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80 hover:border-white/20"
                  }
                `}
              >
                <span className="mr-2">{demo.icon}</span>
                {demo.label}
                {activeDemo === demo.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl border-2 border-white/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Back to home */}
          <div className="mt-4 flex items-center gap-4">
            <a
              href="/"
              className="text-xs text-white/30 hover:text-white/60 transition-colors font-mono uppercase tracking-wider"
            >
              ← Back to Vibe Code
            </a>
            <span className="text-white/10">|</span>
            <a
              href="https://t.me/vibey_ai_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/60 transition-colors font-mono uppercase tracking-wider"
            >
              Chat with Vibey on Telegram
            </span>
          </div>
        </div>
      </div>

      {/* Particle sparkles for easter mode */}
      {activeDemo === "easter" && (
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Preload model
useGLTF.preload("/models/vibey.glb");
