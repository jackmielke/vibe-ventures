import { motion } from "framer-motion";

export const AnimatedWaves = () => {
  return (
    <div className="relative w-full h-32 overflow-hidden">
      {/* Wave Layer 1 - Slowest, deepest */}
      <motion.div
        className="absolute inset-0"
        animate={{
          transform: ["translateX(0%)", "translateX(-50%)"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg
          className="absolute bottom-0 w-[200%] h-full"
          viewBox="0 0 2880 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C480,90 720,90 1440,60 C2160,30 2400,30 2880,60 L2880,120 L0,120 Z"
            fill="rgba(103, 232, 249, 0.2)"
          />
        </svg>
      </motion.div>

      {/* Wave Layer 2 - Medium speed */}
      <motion.div
        className="absolute inset-0"
        animate={{
          transform: ["translateX(-25%)", "translateX(-75%)"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg
          className="absolute bottom-0 w-[200%] h-full"
          viewBox="0 0 2880 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C480,75 720,75 1440,45 C2160,15 2400,15 2880,45 L2880,120 L0,120 Z"
            fill="rgba(165, 243, 252, 0.3)"
          />
        </svg>
      </motion.div>

      {/* Wave Layer 3 - Fastest, closest */}
      <motion.div
        className="absolute inset-0"
        animate={{
          transform: ["translateX(-50%)", "translateX(0%)"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg
          className="absolute bottom-0 w-[200%] h-full"
          viewBox="0 0 2880 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C480,60 720,60 1440,30 C2160,0 2400,0 2880,30 L2880,120 L0,120 Z"
            fill="rgba(207, 250, 254, 0.4)"
          />
        </svg>
      </motion.div>
    </div>
  );
};
