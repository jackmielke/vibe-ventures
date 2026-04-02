import { motion } from "framer-motion";
import { ArrowRight, Users, Calendar, Trophy, Gamepad2, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { icon: Users, value: "16", label: "Core Residents" },
  { icon: Users, value: "250+", label: "Visitors" },
  { icon: Calendar, value: "34+", label: "Events Hosted" },
  { icon: Trophy, value: "15", label: "Demos Shipped" },
  { icon: Gamepad2, value: "30+", label: "Local Kids Coding" },
  { icon: Rocket, value: "1", label: "ETHGlobal Winner" },
];

export function PatagoniaProof() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="border border-[#1a1a2e]/8 bg-white/70 backdrop-blur-sm p-8 md:p-12 rounded-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-blue-500/50 mb-3">
            Where it started
          </p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 text-[#1a1a2e]">
            Patagonia: Our Proof of Vibes
          </h2>
          <p className="text-lg md:text-xl text-[#1a1a2e]/55 leading-relaxed max-w-3xl mb-10">
            Vibe Code Residency v1 in Edge City Patagonia - 16 builders embedded in a popup village
            for a month. We shipped demos, hosted hackathons, taught 30+ local kids to vibe code
            their own arcade games, and one team went on to win ETHGlobal and spin out{" "}
            <a
              href="https://aqua0.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline underline-offset-4 hover:text-blue-500 transition-colors"
            >
              Aqua0..
            </a>
            .
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="border border-[#1a1a2e]/8 bg-white/60 p-5 text-center rounded-sm"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <stat.icon className="w-5 h-5 mx-auto mb-2 text-blue-400/50" />
                <p className="text-2xl md:text-3xl font-black text-[#1a1a2e]">{stat.value}</p>
                <p className="text-xs text-[#1a1a2e]/45 uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-[#1a1a2e]/8 pt-8">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-blue-500/50 mb-3">
              What's next
            </p>
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 text-[#1a1a2e]">
              Edge Esmeralda - The Next Chapter
            </h3>
            <p className="text-lg text-[#1a1a2e]/55 leading-relaxed max-w-3xl mb-6">
              May 30 - June 27, Healdsburg, California. A massive step up - 1,000+ person pop-up
              village powered by{" "}
              <a
                href="https://www.edgeesmeralda.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-500 transition-colors"
              >
                Edge Esmeralda
              </a>
              . Same ethos, bigger stage.
            </p>
            <Link
              to="/form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1a2e] text-white font-black text-lg uppercase tracking-wide hover:bg-[#1a1a2e]/90 transition-all rounded-sm"
            >
              Join Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
