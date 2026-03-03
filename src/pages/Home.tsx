import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const TELEGRAM_LINK = "https://t.me/+1nl8VxnwNONkOGIx";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-slate-800 to-black">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.7)", playbackRate: 0.5 } as React.CSSProperties}
        ref={(el) => { if (el) el.playbackRate = 0.5; }}
      >
        <source src="/videos/cloud-bg.mp4" type="video/mp4" />
      </video>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-[0.85]"
          style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.4)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Vibe Code Residency
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl tracking-wide opacity-80">at Edge Esmeralda</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-white/80 max-w-lg font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          A home for visionaries, believers, and builders.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-black text-lg uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all"
          >
            Join Community
            <ArrowRight className="w-5 h-5" />
          </a>
          <Link
            to="/ventures"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-black text-lg uppercase tracking-wide border-4 border-white hover:bg-white hover:text-black transition-all"
          >
            Explore
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
