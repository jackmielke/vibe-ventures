import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Cpu, FileText, Rocket, Users } from "lucide-react";
import { updatePageMetadata } from "@/lib/seo-utils";

const TELEGRAM_LINK = "https://t.me/+1nl8VxnwNONkOGIx";

const GlassCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    className={`relative rounded-2xl border border-white/[0.15] overflow-hidden ${className}`}
    style={{
      background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
      backdropFilter: "blur(24px) saturate(1.4)",
      WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.1), 0 20px 60px -15px rgba(0,0,0,0.4)",
    }}
  >
    {/* Specular highlight */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

const SectionDivider = () => (
  <div className="flex items-center gap-4 my-10 md:my-14">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
  </div>
);

const deliverables = [
  {
    icon: FileText,
    title: "Company OS Blueprint",
    items: [
      "Key workflows mapped and simplified",
      "Tools, automations, and integrations decided",
      'Clear "single source of truth" setup (e.g., Notion + internal apps)',
    ],
  },
  {
    icon: Cpu,
    title: "Working Internal Tools",
    items: [
      "Lightweight apps + automations for your real use cases",
      "$2.5M Catering OS (quoting, scheduling, prep workflows)",
      "Construction OS (project tracking, field–HQ loop)",
      "Community OS at Edge Esmeralda (events, members, comms)",
    ],
  },
  {
    icon: Rocket,
    title: "Docs & Rollout Plan",
    items: [
      "Notion pages, quick videos, and a 30–90 day rollout plan",
      "Clear before/after story and ROI narrative for leadership",
      "Live case studies and examples of these systems in action",
    ],
  },
];

export default function AIChampion() {
  useEffect(() => {
    updatePageMetadata({
      title: "AI Champion Proposal — Vibe Code Residency × Edge Esmeralda",
      description:
        "Send your best people to build your company's AI-powered operating system. A month-long immersion at Edge Esmeralda with the Vibe Code Residency community.",
      image: "/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png",
      url: window.location.href,
      type: "article",
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Cloud video background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.5) saturate(1.1)" }}
        >
          <source src="/videos/edge-bg.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{ backgroundImage: "url('/images/cloud-bg.png')", filter: "brightness(0.5)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-8 py-16 md:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-sm text-xs uppercase tracking-[0.2em] text-white/70 mb-8">
            <span>Corporate Sponsorship</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>OS Builders Track</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] mb-6">
            Your AI
            <br />
            <span className="bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
              Champion
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-xl mx-auto leading-relaxed">
            Send your best people to design and build an{" "}
            <span className="text-white font-semibold">AI-powered operating system</span> for your company
            at Edge Esmeralda.
          </p>
        </motion.div>

        {/* What This Is */}
        <GlassCard className="p-6 md:p-10" delay={0.1}>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">What This Is</h2>
          <div className="space-y-4 text-white/70 text-[15px] md:text-base leading-relaxed">
            <p>
              <a href="https://www.edgeesmeralda.com" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-white/80 transition-colors">Edge Esmeralda</a>{" "}
              is a month-long living lab for AI-native builders in community.
            </p>
            <p>
              The <span className="text-white font-semibold">OS Builders Track</span> is a focused track where 1–2 of your best people
              come to design and build a unified operating system for your company: the workflows, tools,
              and internal apps that tie your business together and solve key problems.
            </p>
          </div>
        </GlassCard>

        <SectionDivider />

        {/* Why Sponsor */}
        <GlassCard className="p-6 md:p-10" delay={0.15}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white/80" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">Why Sponsor Someone</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="text-white font-bold text-lg mb-2">Translate AI → Unified Systems</h3>
              <ul className="space-y-2 text-white/70 text-[15px] md:text-base">
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  Turn scattered tools and docs into a coherent "company OS"
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  Build AI-powered internal tools (with platforms like Lovable + Claude)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  Set up repeatable workflows so meetings, projects, and data feed one place
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-white/10">
              <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 text-white/60" />
                Who You Send
              </h3>
              <ul className="space-y-2 text-white/70 text-[15px] md:text-base">
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  1–2 AI champions from your team
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  Don't need to be highly technical
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  Do need to be: curious, systems-minded, excited to accelerate the business and their career
                </li>
              </ul>
              <p className="text-white/50 text-sm mt-3 italic">
                They come back as internal OS Builders who can spread these practices across the org.
              </p>
            </div>
          </div>
        </GlassCard>

        <SectionDivider />

        {/* Deliverables */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6 text-center"
        >
          Tangible Deliverables
        </motion.h2>
        <div className="space-y-4">
          {deliverables.map((d, i) => (
            <GlassCard key={d.title} className="p-6 md:p-8" delay={0.1 + i * 0.08}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                  <d.icon className="w-4 h-4 text-white/80" />
                </div>
                <h3 className="text-lg font-bold text-white">{d.title}</h3>
              </div>
              <ul className="space-y-2 text-white/70 text-[15px] md:text-base">
                {d.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>

        <SectionDivider />

        {/* Investment */}
        <GlassCard className="p-6 md:p-10 text-center" delay={0.2}>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">
            Format & Investment
          </h2>
          <div className="space-y-3 text-white/70 text-[15px] md:text-base">
            <p>
              <span className="text-white font-semibold">Location:</span> Edge Esmeralda — with the Vibe Code Residency community
            </p>
            <p>
              <span className="text-white font-semibold">Duration:</span> Ideally 1 month (2+ weeks possible with tight focus)
            </p>
          </div>
          <div className="mt-8 inline-block">
            <div
              className="px-8 py-5 rounded-2xl border border-white/20"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
                backdropFilter: "blur(20px)",
                boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.15), 0 8px 32px -8px rgba(0,0,0,0.3)",
              }}
            >
              <div className="text-sm text-white/50 uppercase tracking-widest mb-1">Per OS Builder</div>
              <div className="text-4xl md:text-5xl font-black text-white">$10,000</div>
              <div className="text-xs text-white/40 mt-1">Corporate-sponsored</div>
            </div>
          </div>
        </GlassCard>

        <SectionDivider />

        {/* Next Steps */}
        <GlassCard className="p-6 md:p-10" delay={0.2}>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">Next Steps</h2>
          <ol className="space-y-3 text-white/70 text-[15px] md:text-base">
            {[
              "Identify 1–2 AI-curious employees who are natural systems thinkers",
              "Align on 1–3 high-value workflows you want transformed",
              "Confirm dates and sponsorship",
              "We onboard them with a short pre-residency questionnaire so they arrive ready to build your company's OS",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-white/70 shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </GlassCard>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-14 md:mt-20"
        >
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-base font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] border border-white/20"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)",
              backdropFilter: "blur(20px)",
            }}
          >
            Let's Talk
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-white/40 text-sm mt-4">
            Reach out via Telegram or email to get started
          </p>
        </motion.div>

        {/* Footer attribution */}
        <div className="text-center mt-20 pb-8 text-xs text-white/20 space-y-1">
          <p>
            <a href="https://www.edgeesmeralda.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/40 transition-colors">
              Edge Esmeralda
            </a>
            {" × "}
            <a href="/" className="hover:text-white/40 transition-colors">
              Vibe Code Residency
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
