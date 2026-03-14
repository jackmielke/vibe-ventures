import { motion } from "framer-motion";

const moments = [
  {
    time: "SUNRISE",
    title: "You wake up and check the calendar",
    description: "It's impossibly full. A breathwork session. A talk on network states. A build sprint with the OS crew. A Vibe Camp crossover. Sunset sauna. You can't do everything. That's the point - you choose your adventure.",
    detail: "Edge Esmeralda runs 100+ events per week across health, tech, governance, art, and community. You'll never be bored. You might be overwhelmed. In the best way.",
    visual: "📅",
  },
  {
    time: "MORNING",
    title: "A workshop rewires your brain",
    description: "You signed up for a longevity talk because why not. Thirty minutes in, you're sketching a health tracking agent on your phone. The researcher notices. She wants to collaborate.",
    detail: "The best builds come from unexpected inspiration. Edge's programming is the spark. The Vibe House is where you light the fire.",
    visual: "🧠",
  },
  {
    time: "MIDDAY",
    title: "You walk to the Vibe House and start building",
    description: "Your laptop opens to the thing you've been procrastinating on for months. But here, surrounded by 15 builders all shipping their own OS, you start. And you don't stop.",
    detail: "Catering OS. VC Fund OS. Agency OS. Community Ops OS. Everyone is building something real on top of an already-profitable business. The energy is contagious.",
    visual: "⚡",
  },
  {
    time: "AFTERNOON",
    title: "A kid teaches you something",
    description: "Vibe Camp is running next door. A 10-year-old walks over and asks what you're building. You explain. She has a better idea for the UX. You implement it. She's right.",
    detail: "We take children and their creativity seriously. Vibe Camp isn't childcare - it's a little school of magic where kids and adults build together.",
    visual: "✨",
  },
  {
    time: "GOLDEN HOUR",
    title: "Sauna. Cold plunge. Silence.",
    description: "The Healdsburg sun drops behind the hills. Steam rises. Ice water shocks you back to life. For five minutes, you think about absolutely nothing. It's the most productive thing you've done all day.",
    detail: "Building is intense. Recovery is sacred. The rhythm of creation and rest is what makes a month-long residency sustainable - and transformative.",
    visual: "🌅",
  },
  {
    time: "EVENING",
    title: "Dinner and demo prep",
    description: "Long tables. Sonoma wine. Someone shares a breakthrough. Someone else shares a failure. Both get cheered. You realize your demo isn't ready. You stay up to make it great.",
    detail: "Sunday is Demo Day. Every week. Ship something. Show something. Get feedback. Iterate. This is the rhythm that compounds over a month.",
    visual: "🏆",
  },
];

export function DayInLifeStoryCards() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-3">
            Immerse
          </p>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            How Was That Just One Day?
          </h2>
        </motion.div>

        <div className="space-y-4">
          {moments.map((moment, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden group hover:bg-white/10 transition-all duration-500">
                {/* Time bar */}
                <div className="flex items-center gap-4 px-8 py-4 border-b border-white/5">
                  <span className="text-4xl">{moment.visual}</span>
                  <span className="text-xs font-mono font-black text-white/30 tracking-[0.4em]">
                    {moment.time}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                  <span className="text-white/10 font-mono text-sm">
                    {String(i + 1).padStart(2, "0")}/{String(moments.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4 leading-tight">
                    {moment.title}
                  </h3>
                  <p className="text-white/60 text-lg leading-relaxed mb-6">
                    {moment.description}
                  </p>
                  <p className="text-white/30 text-sm leading-relaxed border-l-2 border-white/10 pl-4">
                    {moment.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white/60">
            And tomorrow, you do it all again.
          </p>
          <p className="text-white/30 text-sm font-mono mt-3 italic">
            For a whole month.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
