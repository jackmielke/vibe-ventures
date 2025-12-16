import { motion } from "framer-motion";
import { ArrowLeft, Calendar, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

const SanFrancisco = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated GIF Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('/images/bay-bridge-loop.gif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      
      {/* Dark overlay for readability */}
      <div className="fixed inset-0 z-10 bg-black/60" />
      
      {/* Content */}
      <div className="relative z-20 min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="p-6">
          <Link 
            to="/ventures" 
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Vibe Ventures</span>
          </Link>
        </nav>

        {/* Hero Content */}
        <main className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block px-4 py-2 mb-6 text-xs font-bold tracking-widest uppercase bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white">
                Experimental • Coming Soon
              </span>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
                San Francisco
              </h1>
              
              <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
                Building at the intersection of technology and possibility. 
                Join us in the city where the future is made.
              </p>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-8 mb-12"
            >
              <div className="flex items-center gap-3 text-white/70">
                <Calendar className="w-5 h-5" />
                <span className="text-lg">January - February 2026</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">Bay Area, California</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <Users className="w-5 h-5" />
                <span className="text-lg">Limited Spots</span>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="https://t.me/+1nl8VxnwNONkOGIx"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-white/90 transition-colors"
              >
                Join the Community
              </a>
              <Link
                to="/form"
                className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
              >
                Express Interest
              </Link>
            </motion.div>
          </div>
        </main>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="p-6 md:p-12"
        >
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">Build</h3>
              <p className="text-white/60 text-sm">
                Intensive coding sessions, workshops, and mentorship from industry leaders.
              </p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">Connect</h3>
              <p className="text-white/60 text-sm">
                Network with founders, investors, and builders shaping the future.
              </p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">Launch</h3>
              <p className="text-white/60 text-sm">
                Demo day with the Bay Area tech community and potential investors.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="p-6 text-center text-white/40 text-sm">
          <p>© 2025 Vibe Ventures. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default SanFrancisco;
