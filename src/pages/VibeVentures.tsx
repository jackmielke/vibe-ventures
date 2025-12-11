import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import venturesBg from "@/assets/ventures-bg.png";
import { Link } from "react-router-dom";
import { VibeGallery } from "@/components/VibeGallery";

const VibeVentures = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-4 border-black">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-white uppercase">
              Vibe Ventures
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-white/80 font-bold uppercase text-sm tracking-wide">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#residencies" className="hover:text-white transition-colors">
              Residencies
            </a>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <a href="#join" className="hover:text-white transition-colors">
              Join
            </a>
          </div>
          <Link
            to="/thailand"
            className="px-6 py-2 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all"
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
      <section className="py-8 bg-black">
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
      <section id="residencies" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl md:text-6xl font-black text-white text-center mb-16 uppercase tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Upcoming Residencies
          </motion.h2>

          {/* Brutalist Grid */}
          <div className="grid md:grid-cols-2 gap-0 max-w-5xl mx-auto border-4 border-white">
            {/* Thailand Card */}
            <motion.div
              className="border-4 border-white bg-black p-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-accent p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black text-white text-sm font-black uppercase tracking-wide mb-4">
                  Now Accepting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-black uppercase">
                  Thailand
                </h3>
                <p className="text-black/80 mt-2 font-bold uppercase tracking-wide">
                  Koh Phangan • Jan–Mar 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Two months of intensive building in paradise. Co-living,
                  co-working, co-creating with 50+ builders.
                </p>
                <Link
                  to="/thailand"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Patagonia Card */}
            <motion.div
              className="border-4 border-white bg-black p-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-secondary p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-black text-sm font-black uppercase tracking-wide mb-4">
                  Coming Soon
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-black uppercase">
                  Patagonia
                </h3>
                <p className="text-black/80 mt-2 font-bold uppercase tracking-wide">
                  Argentina • TBD 2026
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Mountains, glaciers, and infinite inspiration. Details coming
                  soon.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Join Waitlist
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Portugal Card */}
            <motion.div
              className="border-4 border-white bg-black p-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-primary p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Portugal
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Lisbon • TBD
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Europe's creative capital. Surf, sun, and startups.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Coming 2027
                </span>
              </div>
            </motion.div>

            {/* Japan Card */}
            <motion.div
              className="border-4 border-white bg-black p-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-gradient-to-br from-rose-500 to-orange-400 p-6 border-b-4 border-white">
                <span className="inline-block px-4 py-2 bg-black/20 text-white text-sm font-black uppercase tracking-wide mb-4">
                  Scouting
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Japan
                </h3>
                <p className="text-white/80 mt-2 font-bold uppercase tracking-wide">
                  Kyoto • TBD
                </p>
              </div>
              <div className="p-6">
                <p className="text-white/80 mb-6 text-lg">
                  Ancient temples, future tech. Where tradition meets
                  innovation.
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white/60 font-black uppercase tracking-wide border-4 border-white/30 cursor-not-allowed">
                  Coming 2027
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section - Converging Tree */}
      <section className="py-24 bg-black border-t-4 border-white overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-5xl md:text-6xl font-black text-white text-center mb-4 uppercase tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Journey
          </motion.h2>
          <motion.p
            className="text-white/60 text-center mb-16 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Two paths converging into one movement
          </motion.p>

          <div className="max-w-5xl mx-auto relative">
            {/* SVG Lines for Desktop */}
            <svg
              className="absolute inset-0 w-full h-full hidden md:block pointer-events-none"
              preserveAspectRatio="none"
              style={{ minHeight: '900px' }}
            >
              {/* Jack's path (left side) */}
              <motion.path
                d="M 15% 8% L 15% 35% Q 15% 50% 50% 55%"
                stroke="rgba(0, 255, 255, 0.4)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              {/* Mario's path (right side) */}
              <motion.path
                d="M 85% 8% L 85% 35% Q 85% 50% 50% 55%"
                stroke="rgba(255, 107, 107, 0.4)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
              />
              {/* Merged path downward */}
              <motion.path
                d="M 50% 55% L 50% 95%"
                stroke="rgba(255, 255, 255, 0.5)"
                strokeWidth="4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeInOut", delay: 0.8 }}
              />
            </svg>

            {/* Mobile vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-white/30 md:hidden" />

            {/* Two Diverging Paths - Pre-Convergence */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-16">
              {/* Jack's Path */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="ml-16 md:ml-0">
                  <div className="inline-block px-4 py-2 bg-accent text-black font-black uppercase tracking-wide mb-4">
                    Jack's Path
                  </div>
                  <div className="space-y-6">
                    <div className="relative pl-6 border-l-4 border-accent/50">
                      <span className="text-accent/80 font-bold text-sm uppercase tracking-wider">2024</span>
                      <h4 className="text-xl font-black text-white uppercase">Edge City Denver</h4>
                      <p className="text-white/60 text-sm mt-1">First taste of pop-up city magic</p>
                    </div>
                    <div className="relative pl-6 border-l-4 border-accent/50">
                      <span className="text-accent/80 font-bold text-sm uppercase tracking-wider">2024</span>
                      <h4 className="text-xl font-black text-white uppercase">Edge City Lanna</h4>
                      <p className="text-white/60 text-sm mt-1">Chiang Mai – deeper into the ecosystem</p>
                    </div>
                    <div className="relative pl-6 border-l-4 border-accent">
                      <span className="text-accent font-bold text-sm uppercase tracking-wider">2025</span>
                      <h4 className="text-xl font-black text-white uppercase">Edge Esmeralda</h4>
                      <p className="text-white/60 text-sm mt-1">Healdsburg, California – where paths cross</p>
                    </div>
                  </div>
                </div>
                {/* Mobile dot */}
                <div className="absolute left-6 top-0 w-4 h-4 bg-accent rounded-full md:hidden border-4 border-black" />
              </motion.div>

              {/* Mario's Path */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="ml-16 md:ml-0 md:text-right">
                  <div className="inline-block px-4 py-2 bg-secondary text-black font-black uppercase tracking-wide mb-4">
                    Mario's Path
                  </div>
                  <div className="space-y-6">
                    <div className="relative pl-6 md:pl-0 md:pr-6 border-l-4 md:border-l-0 md:border-r-4 border-secondary/50">
                      <span className="text-secondary font-bold text-sm uppercase tracking-wider">2024</span>
                      <h4 className="text-xl font-black text-white uppercase">Edge City Austin</h4>
                      <p className="text-white/60 text-sm mt-1">Builder community roots in Texas</p>
                    </div>
                    <div className="relative pl-6 md:pl-0 md:pr-6 border-l-4 md:border-l-0 md:border-r-4 border-secondary/50">
                      <span className="text-secondary font-bold text-sm uppercase tracking-wider">2024-25</span>
                      <h4 className="text-xl font-black text-white uppercase">Epic Life Adventures</h4>
                      <p className="text-white/60 text-sm mt-1">Building, traveling, creating worldwide</p>
                    </div>
                    <div className="relative pl-6 md:pl-0 md:pr-6 border-l-4 md:border-l-0 md:border-r-4 border-secondary">
                      <span className="text-secondary font-bold text-sm uppercase tracking-wider">2025</span>
                      <h4 className="text-xl font-black text-white uppercase">Edge Esmeralda</h4>
                      <p className="text-white/60 text-sm mt-1">Healdsburg, California – where paths cross</p>
                    </div>
                  </div>
                </div>
                {/* Mobile dot */}
                <div className="absolute left-6 top-0 w-4 h-4 bg-secondary rounded-full md:hidden border-4 border-black" />
              </motion.div>
            </div>

            {/* Convergence Point */}
            <motion.div
              className="relative flex justify-center mb-12"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="ml-16 md:ml-0 text-center">
                <div className="inline-block px-6 py-3 bg-white text-black font-black text-2xl uppercase tracking-wide border-4 border-white">
                  May 2025
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white uppercase mt-4">
                  The First Gathering
                </h3>
                <p className="text-white/70 mt-2 max-w-md mx-auto">
                  Jack and Mario meet at Edge Esmeralda. A shared vision emerges – what if we built this for builders?
                </p>
                {/* Convergence visual */}
                <div className="hidden md:flex justify-center items-center gap-4 mt-6">
                  <div className="w-12 h-1 bg-accent" />
                  <div className="w-6 h-6 bg-white rounded-full border-4 border-black" />
                  <div className="w-12 h-1 bg-secondary" />
                </div>
              </div>
              {/* Mobile dot */}
              <div className="absolute left-6 top-0 w-6 h-6 bg-white rounded-full md:hidden border-4 border-black" />
            </motion.div>

            {/* Post-Convergence Timeline */}
            <div className="space-y-10">
              {/* Patagonia */}
              <motion.div
                className="relative flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="ml-16 md:ml-0 md:text-center max-w-lg">
                  <span className="inline-block px-4 py-2 bg-primary text-white font-black uppercase tracking-wide mb-2">
                    Nov 2025
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase">
                    Edge City Patagonia
                  </h3>
                  <p className="text-white/70 mt-2">
                    First official Vibe Code Residency. Testing the format with a small group of builders in the mountains.
                  </p>
                </div>
                {/* Mobile dot */}
                <div className="absolute left-6 top-0 w-4 h-4 bg-primary rounded-full md:hidden border-4 border-black" />
              </motion.div>

              {/* Vibe Ventures Formation */}
              <motion.div
                className="relative flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <div className="ml-16 md:ml-0 md:text-center max-w-lg">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-accent to-secondary text-black font-black uppercase tracking-wide mb-2">
                    2026
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase">
                    Vibe Ventures is Born
                  </h3>
                  <p className="text-white/70 mt-2">
                    Formalizing the vision. Thailand launch in January. Planning for Edge Esmeralda 2026 and beyond.
                  </p>
                </div>
                {/* Mobile dot */}
                <div className="absolute left-6 top-0 w-4 h-4 bg-accent rounded-full md:hidden border-4 border-black" />
              </motion.div>

              {/* Future */}
              <motion.div
                className="relative flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <div className="ml-16 md:ml-0 md:text-center max-w-lg">
                  <span className="inline-block px-4 py-2 bg-white/20 text-white font-black uppercase tracking-wide mb-2 border-2 border-white/40">
                    The Future
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase">
                    Global Expansion
                  </h3>
                  <p className="text-white/70 mt-2">
                    Portugal, Japan, and new locations. Edge Esmeralda every May. A movement of builders, worldwide.
                  </p>
                </div>
                {/* Mobile dot */}
                <div className="absolute left-6 top-0 w-4 h-4 bg-white/50 rounded-full md:hidden border-4 border-black" />
              </motion.div>
            </div>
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
            <h2 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase tracking-tight">
              Ready to Build?
            </h2>
            <p className="text-xl text-black/80 max-w-xl mx-auto mb-10">
              Applications for Thailand 2026 are now open. Join 50+ builders for
              two months of creation and connection.
            </p>
            <Link
              to="/thailand"
              className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-black text-xl uppercase tracking-wide border-4 border-black hover:bg-transparent hover:text-black transition-all"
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
              <Link
                to="/blog"
                className="hover:text-background transition-colors"
              >
                Blog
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
