import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    "/lovable-uploads/0b689b9c-058e-4aa2-a2ae-69b83dce6c98.png",
    "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
    "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
    "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
    "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
    "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png",
    "/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png",
    "/lovable-uploads/d3bf9264-00ed-4361-9aa1-df2dc55ffd1c.png",
    "/lovable-uploads/e320731f-a0c9-4259-bd7f-624689806a16.png"
  ];

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Vibe Board
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Feel the energy, see the vision. This is what we're building together.
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <motion.div
                key={image}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/40 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm font-medium">Vision #{index + 1}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Ready to Join the Vision?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Be part of something extraordinary. Apply to join our community of creators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/form"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors"
              >
                Apply to Join
              </a>
              <a 
                href="/"
                className="inline-flex items-center justify-center px-8 py-4 border border-border bg-card/50 font-medium rounded-xl hover:bg-card transition-colors"
              >
                Back to Home
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}