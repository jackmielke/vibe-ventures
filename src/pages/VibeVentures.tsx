import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import venturesBg from "@/assets/ventures-bg.png";
import { Link } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";

const VibeVentures = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground border-b-4 border-foreground">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-background uppercase">
              Vibe Ventures
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-background/80 font-bold uppercase text-sm tracking-wide">
            <a href="#about" className="hover:text-background transition-colors">
              About
            </a>
            <a href="#residencies" className="hover:text-background transition-colors">
              Residencies
            </a>
            <a href="#join" className="hover:text-background transition-colors">
              Join
            </a>
          </div>
          <Link
            to="/thailand"
            className="px-6 py-2 bg-background text-foreground font-black uppercase tracking-wide border-4 border-background hover:bg-transparent hover:text-background transition-all"
          >
            Apply Now
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${venturesBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-foreground leading-[0.85] uppercase"
              style={{ textShadow: "6px 6px 0px rgba(0,0,0,0.3)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Build Dreams
              <br />
              <span className="text-foreground">That Catch Fire</span>
            </motion.h1>

            <motion.p
              className="mt-8 text-xl md:text-2xl text-foreground/90 max-w-xl leading-relaxed font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Bringing together the most ambitious builders, creators, and
              dreamers in stunning locations around the world.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Link
                to="/thailand"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-black text-lg uppercase tracking-wide border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all"
              >
                Join Thailand 2026
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-foreground font-black text-lg uppercase tracking-wide border-4 border-foreground hover:bg-foreground hover:text-background transition-all"
              >
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tight">
              More Than a Retreat.
              <br />
              <span className="text-accent">A Movement.</span>
            </h2>
            <p className="text-xl text-background/80 leading-relaxed max-w-2xl mx-auto">
              We curate transformative experiences where ambitious people come
              together to build, learn, and grow. The best ideas emerge when
              brilliant minds connect in inspiring environments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-8 bg-foreground">
        <VibeGallery
          images={[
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
          ]}
        />
      </section>

      {/* Residencies Section - Neo-Brutalist Grid */}
      <section id="residencies" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl md:text-6xl font-black text-foreground text-center mb-16 uppercase tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Upcoming Residencies
          </motion.h2>

          {/* Brutalist Grid */}
          <div className="grid md:grid-cols-2 gap-0 max-w-5xl mx-auto border-4 border-foreground">
            {/* Thailand Card */}
            <motion.div
              className="border-4 border-foreground bg-background p-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-accent p-6 border-b-4 border-foreground">
                <span className="inline-block px-4 py-2 bg-foreground text-background text-sm font-black uppercase tracking-wide mb-4">
                  Now Accepting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-foreground uppercase">
                  Thailand
                </h3>
                <p className="text-foreground/80 mt-2 font-bold uppercase tracking-wide">
                  Koh Phangan • Jan–Mar 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-foreground/80 mb-6 text-lg">
                  Two months of intensive building in paradise. Co-living,
                  co-working, co-creating with 50+ builders.
                </p>
                <Link
                  to="/thailand"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-black uppercase tracking-wide border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Patagonia Card */}
            <motion.div
              className="border-4 border-foreground bg-background p-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-secondary p-6 border-b-4 border-foreground">
                <span className="inline-block px-4 py-2 bg-foreground/20 text-foreground text-sm font-black uppercase tracking-wide mb-4">
                  Coming Soon
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-foreground uppercase">
                  Patagonia
                </h3>
                <p className="text-foreground/80 mt-2 font-bold uppercase tracking-wide">
                  Argentina • TBD 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-foreground/80 mb-6 text-lg">
                  Mountains, glaciers, and infinite inspiration. Details coming
                  soon.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/10 text-foreground/60 font-black uppercase tracking-wide border-4 border-foreground/30 cursor-not-allowed">
                  Join Waitlist
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Portugal Card */}
            <motion.div
              className="border-4 border-foreground bg-background p-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-muted p-6 border-b-4 border-foreground">
                <span className="inline-block px-4 py-2 bg-foreground/20 text-foreground text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-foreground uppercase">
                  Portugal
                </h3>
                <p className="text-foreground/80 mt-2 font-bold uppercase tracking-wide">
                  Lisbon • TBD
                </p>
              </div>
              <div className="p-6">
                <p className="text-foreground/80 mb-6 text-lg">
                  Europe's creative capital. Surf, sun, and startups.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/10 text-foreground/60 font-black uppercase tracking-wide border-4 border-foreground/30 cursor-not-allowed">
                  Coming 2027
                </span>
              </div>
            </motion.div>

            {/* Japan Card */}
            <motion.div
              className="border-4 border-foreground bg-background p-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-primary/20 p-6 border-b-4 border-foreground">
                <span className="inline-block px-4 py-2 bg-foreground/20 text-foreground text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-foreground uppercase">
                  Japan
                </h3>
                <p className="text-foreground/80 mt-2 font-bold uppercase tracking-wide">
                  Kyoto • TBD
                </p>
              </div>
              <div className="p-6">
                <p className="text-foreground/80 mb-6 text-lg">
                  Ancient temples, future tech. Where tradition meets
                  innovation.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/10 text-foreground/60 font-black uppercase tracking-wide border-4 border-foreground/30 cursor-not-allowed">
                  Coming 2027
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tight">
                It's About the People
              </h2>
              <p className="text-xl text-background/80 leading-relaxed mb-12">
                Our community is a curated collective of builders, artists,
                founders, engineers, and dreamers. People who ship. People who
                care. People who want to make a dent in the universe.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center gap-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {[
                "Founders",
                "Engineers",
                "Designers",
                "Creators",
                "Researchers",
                "Artists",
                "Writers",
                "Builders",
              ].map((role) => (
                <div
                  key={role}
                  className="px-6 py-3 bg-background text-foreground font-black uppercase tracking-wide border-4 border-background"
                >
                  {role}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="join" className="py-24 bg-accent">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 uppercase tracking-tight">
              Ready to Build?
            </h2>
            <p className="text-xl text-foreground/80 max-w-xl mx-auto mb-10">
              Applications for Thailand 2026 are now open. Join 50+ builders for
              two months of creation and connection.
            </p>
            <Link
              to="/thailand"
              className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background font-black text-xl uppercase tracking-wide border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all"
            >
              Apply for Thailand
              <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background border-t-4 border-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-xl font-black uppercase tracking-tight">
              Vibe Ventures
            </span>
            <div className="flex items-center gap-6 text-background/60 font-bold uppercase text-sm">
              <Link to="/" className="hover:text-background transition-colors">
                Home
              </Link>
              <Link
                to="/thailand"
                className="hover:text-background transition-colors"
              >
                Thailand
              </Link>
              <a
                href="#about"
                className="hover:text-background transition-colors"
              >
                About
              </a>
            </div>
            <p className="text-background/40 text-sm font-bold uppercase">
              © 2025 Vibe Ventures
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VibeVentures;
