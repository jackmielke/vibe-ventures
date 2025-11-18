"use client"

import { useEffect, useState } from "react"
import { motion, stagger, useAnimate, AnimatePresence } from "motion/react"
import Floating, { FloatingElement } from "@/components/ui/parallax-floating"
import { X } from "lucide-react"

const exampleImages = [
  {
    url: "/lovable-uploads/meditation-1.jpg",
    title: "Meditation Hall",
  },
  {
    url: "/lovable-uploads/meditation-2.jpg",
    title: "House Meditation",
  },
  {
    url: "/lovable-uploads/meditation-3.jpg",
    title: "Chakra Meditation",
  },
  {
    url: "/lovable-uploads/meditation-4.jpg",
    title: "Self Compassion",
  },
  {
    url: "/lovable-uploads/meditation-5.jpg",
    title: "Vision Journey",
  },
  {
    url: "/lovable-uploads/meditation-6.jpg",
    title: "Sacred Geometry",
  },
  {
    url: "/lovable-uploads/meditation-7.jpg",
    title: "Group Meditation",
  },
]

const MeditationArtifacts = () => {
  const [scope, animate] = useAnimate()
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  useEffect(() => {
    animate("img", { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.15) })
  }, [animate])

  return (
    <>
      <div
        className="flex w-full h-screen justify-center items-center bg-black overflow-hidden"
        ref={scope}
      >
      <motion.div
        className="z-50 text-center space-y-4 items-center flex flex-col"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.88, delay: 1.5 }}
      >
        <p className="text-5xl md:text-7xl z-50 text-white font-light" style={{ fontFamily: "'Instrument Sans', sans-serif" }}>
          meditation artifacts.
        </p>
      </motion.div>

      <Floating sensitivity={-1} className="overflow-hidden">
        <FloatingElement depth={0.5} className="top-[8%] left-[11%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[0].url}
            alt={exampleImages[0].title}
            onClick={() => setSelectedImage(0)}
            className="w-16 h-16 md:w-24 md:h-24 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[10%] left-[32%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[1].url}
            alt={exampleImages[1].title}
            onClick={() => setSelectedImage(1)}
            className="w-20 h-20 md:w-28 md:h-28 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[2%] left-[53%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[2].url}
            alt={exampleImages[2].title}
            onClick={() => setSelectedImage(2)}
            className="w-28 h-40 md:w-40 md:h-52 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[0%] left-[83%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[3].url}
            alt={exampleImages[3].title}
            onClick={() => setSelectedImage(3)}
            className="w-24 h-24 md:w-32 md:h-32 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>

        <FloatingElement depth={1} className="top-[40%] left-[2%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[4].url}
            alt={exampleImages[4].title}
            onClick={() => setSelectedImage(4)}
            className="w-28 h-28 md:w-36 md:h-36 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[70%] left-[77%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[6].url}
            alt={exampleImages[6].title}
            onClick={() => setSelectedImage(6)}
            className="w-28 h-28 md:w-36 md:h-48 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>

        <FloatingElement depth={4} className="top-[73%] left-[15%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[5].url}
            alt={exampleImages[5].title}
            onClick={() => setSelectedImage(5)}
            className="w-40 md:w-52 h-full object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[80%] left-[50%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[0].url}
            alt={exampleImages[0].title}
            onClick={() => setSelectedImage(0)}
            className="w-24 h-24 md:w-32 md:h-32 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform"
          />
        </FloatingElement>
      </Floating>
    </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md cursor-pointer p-4 md:p-8"
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(null)
              }}
              className="absolute top-6 right-6 z-10 text-white/80 hover:text-white transition-colors duration-300"
            >
              <X size={32} strokeWidth={1.5} />
            </motion.button>
            
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1],
                delay: 0.1 
              }}
              src={exampleImages[selectedImage].url}
              alt={exampleImages[selectedImage].title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default MeditationArtifacts
