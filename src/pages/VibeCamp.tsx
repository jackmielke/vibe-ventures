import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Rocket, Palette, Bug, Gamepad2, Code, Sparkles, Scale, TreePine } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const VibeCamp = () => {
  const [loading, setLoading] = useState(true);
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    telegram: "",
    email: "",
    involvement: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Vibe Camp | This Isn't School";
    
    // Loading animation sequence
    const timer1 = setTimeout(() => setLoadingPhase(1), 1500);
    const timer2 = setTimeout(() => setLoadingPhase(2), 3000);
    const timer3 = setTimeout(() => setLoading(false), 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.telegram.trim()) {
      toast({ title: "Please fill in required fields", variant: "destructive" });
      return;
    }
    
    setSubmitting(true);
    // For now, just show success - can integrate with Supabase later
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({ title: "Thanks! We'll reach out soon." });
    setFormData({ name: "", telegram: "", email: "", involvement: "" });
    setSubmitting(false);
  };

  const studios = [
    { name: "Build Studio", icon: Rocket, color: "bg-orange-500", desc: "Cardboard rockets, robots, and real structures" },
    { name: "Art + Story Studio", icon: Palette, color: "bg-pink-500", desc: "Paint, draw, write, and create surreal worlds" },
    { name: "Nature + Wonder Studio", icon: Bug, color: "bg-green-500", desc: "Explore bugs, plants, and the wild unknown" },
    { name: "Game + Logic Lab", icon: Gamepad2, color: "bg-purple-500", desc: "Build games, puzzles, and strategic thinking" },
    { name: "Vibe Coding Hub", icon: Code, color: "bg-cyan-500", desc: "Learn to vibe code and build digital things" },
    { name: "Future I Want Studio", icon: Sparkles, color: "bg-yellow-500", desc: "Design the world you want to live in" },
    { name: "Kid Constitution Room", icon: Scale, color: "bg-red-500", desc: "Write the rules for your own sovereignty" },
  ];

  // Loading Screen
  if (loading) {
    return (
      <div className="fixed inset-0 bg-emerald-50 flex items-center justify-center z-50">
        <AnimatePresence mode="wait">
          {loadingPhase === 0 && (
            <motion.h1
              key="phase0"
              className="text-5xl md:text-7xl font-black text-black uppercase tracking-tight text-center px-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              This isn't school.
            </motion.h1>
          )}
          {loadingPhase === 1 && (
            <motion.h1
              key="phase1"
              className="text-5xl md:text-7xl font-black text-emerald-600 uppercase tracking-tight text-center px-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              This is sovereignty.
            </motion.h1>
          )}
          {loadingPhase === 2 && (
            <motion.div
              key="phase2"
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-16 h-16 border-4 border-black border-t-emerald-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-emerald-50 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Photo Collage Background */}
        <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-4 gap-1 p-1 opacity-40">
          {[
            "/lovable-uploads/thailand-1.png",
            "/lovable-uploads/thailand-2.png",
            "/lovable-uploads/thailand-3.png",
            "/lovable-uploads/thailand-4.png",
            "/lovable-uploads/thailand-5.png",
            "/lovable-uploads/thailand-6.png",
            "/lovable-uploads/thailand-7.png",
            "/lovable-uploads/thailand-8.png",
            "/lovable-uploads/thailand-9.png",
            "/lovable-uploads/thailand-10.png",
            "/lovable-uploads/thailand-11.png",
            "/lovable-uploads/thailand-12.png",
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <img 
                src={img} 
                alt="" 
                className="w-full h-full object-cover grayscale-[30%]"
              />
            </div>
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/90 via-emerald-50/70 to-emerald-50" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-6 py-2 bg-black text-white text-sm md:text-base font-black uppercase tracking-widest mb-8 border-4 border-black">
              at Edge Esmeralda
            </span>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-[10rem] lg:text-[12rem] font-black text-black uppercase leading-[0.85] tracking-tighter"
            style={{ textShadow: "6px 6px 0px rgba(16, 185, 129, 0.4)" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            This isn't
            <br />
            school.
          </motion.h1>

          <motion.p
            className="mt-8 text-xl md:text-2xl text-black/70 font-medium max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            A self-directed creative world for sovereign kids.
            Building, exploring, and making the future they want.
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button
              onClick={() => scrollToSection("about")}
              className="px-10 py-5 bg-black text-white font-black uppercase tracking-wide border-4 border-black hover:bg-transparent hover:text-black transition-all text-lg"
            >
              Learn More
            </button>
            <button
              onClick={() => scrollToSection("get-involved")}
              className="px-10 py-5 bg-emerald-500 text-white font-black uppercase tracking-wide border-4 border-emerald-500 hover:bg-emerald-600 hover:border-emerald-600 transition-all text-lg"
            >
              Get Involved
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-8 h-8 text-black/50" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-black text-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">
              A self-directed creative world
              <br />
              <span className="text-emerald-400">for kids</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/70 mb-4">
              at Edge Esmeralda
            </p>
            <div className="h-1 w-32 bg-emerald-500 mx-auto my-8" />
            <p className="text-2xl md:text-3xl font-bold text-emerald-400 uppercase tracking-wide">
              Agency isn't a reward.
              <br />
              It's the starting point.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Studios Grid */}
      <section className="py-24 bg-emerald-50">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-black text-black text-center mb-16 uppercase tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The Studios
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 max-w-6xl mx-auto border-4 border-black">
            {studios.map((studio, idx) => (
              <motion.div
                key={studio.name}
                className="border-4 border-black bg-white p-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className={`${studio.color} p-6 border-b-4 border-black flex items-center gap-4`}>
                  <studio.icon className="w-10 h-10 text-white" strokeWidth={3} />
                  <h3 className="text-lg font-black text-white uppercase tracking-wide">
                    {studio.name}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-black/70 text-sm font-medium">
                    {studio.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* More Coming */}
            <motion.div
              className="border-4 border-black bg-black/5 p-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: studios.length * 0.05 }}
            >
              <div className="bg-black/10 p-6 border-b-4 border-black flex items-center gap-4">
                <TreePine className="w-10 h-10 text-black/50" strokeWidth={3} />
                <h3 className="text-lg font-black text-black/50 uppercase tracking-wide">
                  + More
                </h3>
              </div>
              <div className="p-5">
                <p className="text-black/50 text-sm font-medium">
                  Kids design their own studios too.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="py-8 bg-black">
        <div className="flex gap-2 overflow-x-auto px-2 pb-2 scrollbar-hide">
          {[
            "/lovable-uploads/thailand-1.png",
            "/lovable-uploads/thailand-3.png",
            "/lovable-uploads/thailand-5.png",
            "/lovable-uploads/thailand-7.png",
            "/lovable-uploads/thailand-9.png",
            "/lovable-uploads/thailand-11.png",
          ].map((img, i) => (
            <div key={i} className="flex-shrink-0 w-64 md:w-80 aspect-video border-4 border-white overflow-hidden">
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="get-involved" className="py-24 bg-emerald-500">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-black text-center mb-4 uppercase tracking-tight">
              Get Involved
            </h2>
            <p className="text-center text-black/70 mb-12 text-lg">
              Parents, collaborators, mentors, documentary folks — let's build this together.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-black font-black uppercase tracking-wide mb-2 text-sm">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-4 bg-white text-black font-bold border-4 border-black focus:outline-none focus:border-black focus:ring-4 focus:ring-black/20"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-black uppercase tracking-wide mb-2 text-sm">
                  Telegram Handle *
                </label>
                <input
                  type="text"
                  value={formData.telegram}
                  onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                  className="w-full px-4 py-4 bg-white text-black font-bold border-4 border-black focus:outline-none focus:border-black focus:ring-4 focus:ring-black/20"
                  placeholder="@yourhandle"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-black uppercase tracking-wide mb-2 text-sm">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-4 bg-white text-black font-bold border-4 border-black focus:outline-none focus:border-black focus:ring-4 focus:ring-black/20"
                  placeholder="you@email.com"
                />
              </div>

              <div>
                <label className="block text-black font-black uppercase tracking-wide mb-2 text-sm">
                  How do you want to be involved?
                </label>
                <textarea
                  value={formData.involvement}
                  onChange={(e) => setFormData({ ...formData, involvement: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-4 bg-white text-black font-bold border-4 border-black focus:outline-none focus:border-black focus:ring-4 focus:ring-black/20 resize-none"
                  placeholder="Parent, mentor, collaborator, documentary..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-8 py-5 bg-black text-white font-black uppercase tracking-widest text-lg border-4 border-black hover:bg-white hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending..." : "Submit"}
              </button>

              <p className="text-center text-black/60 text-sm font-medium">
                We'll reach out soon.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black text-white border-t-4 border-white">
        <div className="container mx-auto px-6 text-center">
          <p className="text-2xl font-black uppercase tracking-tight mb-2">
            Vibe Camp
          </p>
          <p className="text-white/60 font-bold uppercase tracking-wide text-sm">
            at Edge Esmeralda
          </p>
          <div className="mt-6 text-white/40 text-xs uppercase tracking-widest">
            © 2025 • Part of the Vibe Ventures ecosystem
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VibeCamp;
