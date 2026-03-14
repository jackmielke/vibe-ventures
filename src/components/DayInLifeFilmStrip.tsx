import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const moments = [
  {
    time: "7:00 AM",
    title: "Trail Run",
    description: "Vineyards at sunrise. No headphones. Just birdsong and your breathing.",
    bg: "from-amber-900/30 to-orange-900/20",
    accent: "bg-amber-400/20 text-amber-300",
  },
  {
    time: "8:30 AM",
    title: "Breakfast & Serendipity",
    description: "The best ideas start over coffee with someone you just met.",
    bg: "from-yellow-900/20 to-amber-900/20",
    accent: "bg-yellow-400/20 text-yellow-300",
  },
  {
    time: "10:00 AM",
    title: "Build Sprint",
    description: "You pair with a founder building a fund management OS. An hour later, you've prototyped something neither of you expected.",
    bg: "from-blue-900/30 to-cyan-900/20",
    accent: "bg-blue-400/20 text-blue-300",
  },
  {
    time: "12:00 PM",
    title: "Edge City Talk",
    description: "A researcher shares data on sleep optimization. You wonder if you could build an agent for that.",
    bg: "from-violet-900/30 to-purple-900/20",
    accent: "bg-violet-400/20 text-violet-300",
  },
  {
    time: "1:00 PM",
    title: "Farm-to-Table Lunch",
    description: "Sonoma County doesn't mess around with food. Neither do we.",
    bg: "from-green-900/30 to-emerald-900/20",
    accent: "bg-green-400/20 text-green-300",
  },
  {
    time: "3:00 PM",
    title: "Vibe Camp Crossover",
    description: "A kid teaches you how to prompt engineer a game world. You teach her how to deploy it.",
    bg: "from-pink-900/30 to-rose-900/20",
    accent: "bg-pink-400/20 text-pink-300",
  },
  {
    time: "5:30 PM",
    title: "Golden Hour Sauna",
    description: "Steam, ice, sunset over the hills. Reset complete.",
    bg: "from-orange-900/30 to-red-900/20",
    accent: "bg-orange-400/20 text-orange-300",
  },
  {
    time: "8:00 PM",
    title: "Night Builds",
    description: "Some of the best shipping happens after dark. The house is quiet. The code flows.",
    bg: "from-slate-900/40 to-zinc-900/30",
    accent: "bg-slate-400/20 text-slate-300",
  },
];

export function DayInLifeFilmStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-60%"]);

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <motion.div
        className="text-center mb-12 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-3">
          The Film
        </p>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
          Scroll Through a Dream Day
        </h2>
        <p className="mt-4 text-lg text-white/50 max-w-xl mx-auto">
          A different day. Same magic. Let it scroll.
        </p>
      </motion.div>

      {/* Horizontal scroll strip */}
      <motion.div className="flex gap-6 pl-12" style={{ x }}>
        {moments.map((moment, i) => (
          <motion.div
            key={i}
            className={`flex-shrink-0 w-[320px] md:w-[400px] border border-white/10 bg-gradient-to-br ${moment.bg} backdrop-blur-md p-8 relative overflow-hidden group`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
          >
            {/* Film frame markers */}
            <div className="absolute top-0 left-0 right-0 h-6 flex justify-between px-2 items-center">
              {Array.from({ length: 8 }).map((_, j) => (
                <div key={j} className="w-3 h-2 bg-white/10 rounded-sm" />
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-6 flex justify-between px-2 items-center">
              {Array.from({ length: 8 }).map((_, j) => (
                <div key={j} className="w-3 h-2 bg-white/10 rounded-sm" />
              ))}
            </div>

            <div className="pt-4">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest ${moment.accent}`}>
                {moment.time}
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight mt-4 mb-2 group-hover:text-white transition-colors">
                {moment.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                {moment.description}
              </p>
            </div>

            {/* Frame number */}
            <div className="absolute bottom-8 right-6 text-white/10 font-mono text-5xl font-black">
              {String(i + 1).padStart(2, "0")}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
