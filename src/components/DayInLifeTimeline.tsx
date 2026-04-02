import { motion } from "framer-motion";

const moments = [
  {
    time: "7:30 AM",
    title: "Sunrise Movement",
    description: "In the backyard, the morning is still cool. A trail run through the vineyards if that's more your speed. Your body wakes up before your mind does.",
    emoji: "🧘",
    side: "left" as const,
  },
  {
    time: "9:00 AM",
    title: "Check the Community Calendar",
    description: "The broader village is buzzing. Anyone can post an event - a breathwork session, a founder fireside, a foraging walk. You want to go to everything. You pick two.",
    emoji: "📅",
    side: "right" as const,
  },
  {
    time: "10:30 AM",
    title: "Deep Work at the Vibe House",
    description: "Open your laptop. The person next to you is building a community OS. You're in flow - agents running, dashboards taking shape. This is what you came for.",
    emoji: "💻",
    side: "left" as const,
  },
  {
    time: "12:30 PM",
    title: "Community Lunch",
    description: "Someone pitches an idea on a napkin. Granola Notes is listening. Three people want to help. This is how projects start here.",
    emoji: "🍽️",
    side: "right" as const,
  },
  {
    time: "2:00 PM",
    title: "A Talk You Didn't Know You Needed",
    description: "A longevity researcher drops a framework that rewires how you think about health data. You're already sketching an app before she finishes.",
    emoji: "🎤",
    side: "left" as const,
  },
  {
    time: "3:30 PM",
    title: "A Kid Teaches You Something",
    description: "A 12-year-old from Vibe Camp shows you the AI agent he just built. It's better than your first prototype. He asks if you want to collaborate. You say yes.",
    emoji: "✨",
    side: "right" as const,
  },
  {
    time: "6:00 PM",
    title: "Dinner Together",
    description: "Long tables. Great food. Someone shares what they shipped today. You realize you want to ship yours tomorrow.",
    emoji: "🌅",
    side: "left" as const,
  },
  {
    time: "8:00 PM",
    title: "Sauna & Cold Plunge",
    description: "The day's work dissolves in heat and ice. You think about nothing for the first time in months. It's perfect.",
    emoji: "🧊",
    side: "right" as const,
  },
];

export function DayInLifeTimeline() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto border border-[#1a1a2e]/8 bg-[#F6F9FC]/60 backdrop-blur-sm p-8 md:p-12 rounded-sm">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-500/50 mb-3">
            Experience
          </p>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#1a1a2e]">
            A Day in the Life
          </h2>
          <p className="mt-4 text-lg text-[#1a1a2e]/50 max-w-xl mx-auto">
            Every day is impossibly full. Here's what just one looks like.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-blue-200 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {moments.map((moment, i) => (
              <motion.div
                key={i}
                className={`relative md:flex items-center md:min-h-[140px] ${
                  moment.side === "left" ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: moment.side === "left" ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {/* Content */}
                <div className={`md:w-[calc(50%-2rem)] ${moment.side === "left" ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                  <div className="border border-[#1a1a2e]/8 bg-white/80 backdrop-blur-sm p-6 hover:bg-white transition-all duration-300 rounded-sm">
                    <div className={`flex items-center gap-3 mb-2 ${moment.side === "left" ? "md:justify-end" : ""}`}>
                      <span className="text-2xl">{moment.emoji}</span>
                      <span className="text-xs font-mono font-bold text-[#1a1a2e]/35 uppercase tracking-widest">
                        {moment.time}
                      </span>
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-tight mb-1 text-[#1a1a2e]">
                      {moment.title}
                    </h3>
                    <p className="text-[#1a1a2e]/55 text-sm leading-relaxed">
                      {moment.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-blue-300 bg-white z-10 items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>

          {/* Bottom fade */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-[#1a1a2e]/30 text-sm font-mono italic">
              And you think - how was that just one day?
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
