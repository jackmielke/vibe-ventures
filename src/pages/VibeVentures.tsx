import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users, Rocket, Globe, Zap, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const VibeVentures = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-background">vibe ventures</span>
            <Sparkles className="w-5 h-5 text-accent" />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-background/80">
            <a href="#about" className="hover:text-background transition-colors">About</a>
            <a href="#residencies" className="hover:text-background transition-colors">Residencies</a>
            <a href="#community" className="hover:text-background transition-colors">Community</a>
            <a href="#join" className="hover:text-background transition-colors">Join</a>
          </div>
          <Link 
            to="/thailand"
            className="px-6 py-2 bg-accent text-accent-foreground font-bold rounded-full hover:scale-105 transition-transform"
          >
            Apply Now
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Colorful gradient background with noise */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 20%, hsl(320 80% 70% / 0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 30%, hsl(45 90% 70% / 0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 40% 80%, hsl(180 70% 60% / 0.7) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 70%, hsl(280 70% 65% / 0.6) 0%, transparent 50%),
              linear-gradient(180deg, hsl(35 90% 75%) 0%, hsl(180 60% 70%) 100%)
            `,
          }}
        />
        {/* Noise overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Geometric decorations */}
        <motion.div 
          className="absolute top-32 right-[15%] w-48 h-48 bg-[hsl(340_80%_60%)] rounded-lg hidden lg:block"
          initial={{ opacity: 0, y: 50, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: 5 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="absolute inset-4 border-2 border-foreground/20 rounded" />
        </motion.div>
        
        <motion.div 
          className="absolute bottom-40 right-[20%] w-32 h-40 bg-foreground hidden lg:flex items-center justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-accent" />
              <div className="w-16 h-1 bg-accent" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-accent bg-accent" />
              <div className="w-12 h-1 bg-accent" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-accent" />
              <div className="w-14 h-1 bg-accent" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-32 right-[35%] w-24 h-24 border-2 border-foreground/30 hidden lg:block"
          style={{ 
            background: 'repeating-linear-gradient(45deg, transparent, transparent 3px, hsl(var(--foreground) / 0.1) 3px, hsl(var(--foreground) / 0.1) 6px)'
          }}
          initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              className="text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Build Dreams
              <br />
              <span className="text-foreground/90">That Catch Fire</span>
            </motion.h1>
            
            <motion.p 
              className="mt-8 text-xl md:text-2xl text-foreground/80 max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Vibe Ventures brings together the most ambitious builders, 
              creators, and dreamers in stunning locations around the world.
            </motion.p>

            <motion.div 
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Link 
                to="/thailand"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-bold text-lg rounded-lg hover:scale-105 transition-transform shadow-lg"
              >
                Join Thailand Residency
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground/10 text-foreground font-bold text-lg rounded-lg hover:bg-foreground/20 transition-colors backdrop-blur-sm"
              >
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-foreground text-background relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              More Than a Retreat.
              <br />
              <span className="text-accent">A Movement.</span>
            </h2>
            <p className="text-xl text-background/70 leading-relaxed">
              Vibe Ventures curates transformative experiences where ambitious people 
              come together to build, learn, and grow. We believe the best ideas emerge 
              when brilliant minds connect in inspiring environments.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: Users, title: "Curated Community", desc: "Hand-picked builders, creators, and founders who share your drive" },
              { icon: Globe, title: "Global Locations", desc: "From tropical paradises to mountain retreats across the world" },
              { icon: Rocket, title: "Ship Together", desc: "Build real products alongside people who push you forward" },
            ].map((item, i) => (
              <motion.div 
                key={item.title}
                className="p-8 rounded-2xl bg-background/5 backdrop-blur-sm border border-background/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <item.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-background/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Residencies Section */}
      <section id="residencies" className="py-32 relative">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 80% 20%, hsl(280 70% 65% / 0.6) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 80%, hsl(45 90% 70% / 0.6) 0%, transparent 50%),
              linear-gradient(180deg, hsl(180 60% 75%) 0%, hsl(320 70% 75%) 100%)
            `,
          }}
        />
        <div 
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.h2 
            className="text-5xl md:text-6xl font-black text-foreground text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Upcoming Residencies
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Thailand Card */}
            <motion.div 
              className="group relative overflow-hidden rounded-3xl bg-foreground"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-accent to-secondary p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-foreground text-background text-sm font-bold rounded-full mb-4">
                    ACCEPTING APPLICATIONS
                  </span>
                  <h3 className="text-4xl font-black text-foreground">Thailand</h3>
                  <p className="text-foreground/80 mt-2">Chiang Mai • Nov 2025</p>
                </div>
                <div className="flex items-center gap-2 text-foreground/70">
                  <Users className="w-5 h-5" />
                  <span>20 spots remaining</span>
                </div>
              </div>
              <div className="p-6 text-background">
                <p className="text-background/70 mb-4">
                  3 weeks of intensive building at Edge City Lanna. 
                  Co-living, co-working, co-creating.
                </p>
                <Link 
                  to="/thailand"
                  className="inline-flex items-center gap-2 font-bold text-accent hover:gap-4 transition-all"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Coming Soon Card */}
            <motion.div 
              className="group relative overflow-hidden rounded-3xl bg-foreground/10 backdrop-blur-sm border-2 border-dashed border-foreground/30"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[4/3] p-8 flex flex-col justify-center items-center text-center">
                <Zap className="w-16 h-16 text-foreground/40 mb-4" />
                <h3 className="text-3xl font-black text-foreground/60">More Coming</h3>
                <p className="text-foreground/40 mt-2 max-w-xs">
                  Patagonia, Portugal, Japan... We're scouting the next legendary locations.
                </p>
              </div>
              <div className="p-6">
                <p className="text-foreground/50 text-center">
                  Join the community to get early access
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-32 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Heart className="w-16 h-16 text-accent mx-auto mb-6" />
              <h2 className="text-5xl md:text-6xl font-black mb-8">
                The Vibe is the People
              </h2>
              <p className="text-xl text-background/70 leading-relaxed mb-12">
                Our community is a curated collective of builders, artists, founders, 
                engineers, and dreamers. People who ship. People who care. 
                People who want to make a dent in the universe.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {["Founders", "Engineers", "Designers", "Creators", "Researchers", "Artists", "Writers", "Builders"].map((role, i) => (
                <div 
                  key={role}
                  className="px-4 py-3 bg-background/5 rounded-full border border-background/10 text-background/80"
                >
                  {role}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="join" className="py-32 relative">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 50%, hsl(45 90% 70% / 0.9) 0%, transparent 60%),
              linear-gradient(180deg, hsl(35 90% 75%) 0%, hsl(320 70% 70%) 100%)
            `,
          }}
        />
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6">
              Ready to Vibe?
            </h2>
            <p className="text-xl text-foreground/80 max-w-xl mx-auto mb-10">
              Applications for Thailand 2025 are now open. 
              Join 50+ builders for 3 weeks of creation and connection.
            </p>
            <Link 
              to="/thailand"
              className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background font-bold text-xl rounded-full hover:scale-105 transition-transform shadow-2xl"
            >
              Apply for Thailand
              <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">vibe ventures</span>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div className="flex items-center gap-6 text-background/60">
              <Link to="/" className="hover:text-background transition-colors">Home</Link>
              <Link to="/thailand" className="hover:text-background transition-colors">Thailand</Link>
              <a href="#about" className="hover:text-background transition-colors">About</a>
            </div>
            <p className="text-background/40 text-sm">
              © 2025 Vibe Ventures. Ship with intention.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VibeVentures;
