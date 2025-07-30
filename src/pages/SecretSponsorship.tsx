import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const SecretSponsorship = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2070&auto=format')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto text-white"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-lg font-medium mb-4 opacity-90">VibeCode Residency Patagonia</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              A frontier lab for brave creators, built at the edge of the world.
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto opacity-90">
              We're inviting one visionary partner to co-create this experiment in courage, creation, and collective magic in Patagonia.
            </p>
          </div>

          {/* Key Points */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-20"
          >
            <ul className="space-y-4 text-lg max-w-2xl">
              <li className="flex items-start">
                <span className="mr-3 text-2xl">•</span>
                <span>10 bold builders, 30 days, limitless creation at the edge of the world</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-2xl">•</span>
                <span>Patagonia as muse, place-powered courage as the framework</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-2xl">•</span>
                <span>This is not a retreat—it's a living lab for post-AI creation</span>
              </li>
            </ul>
          </motion.div>

          {/* Main Sponsor Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mb-20"
          >
            <div className="border-t border-white/30 pt-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Anchor Sponsor</h2>
              <p className="text-3xl md:text-4xl font-bold mb-8 text-accent">$75K+</p>
              
              <ul className="space-y-4 text-lg">
                <li className="flex items-start">
                  <span className="mr-3 text-xl">•</span>
                  <span>Naming <em>rights</em> to final demo day + recap media</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">•</span>
                  <span>Featured in all content + logo on recap film</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">•</span>
                  <span>Association with frontier innovation + collective courage</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">•</span>
                  <span>Yearlong <em>founding partner</em> status for future residencies</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Other Sponsor Tiers */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mb-16"
          >
            <div className="border-t border-white/30 pt-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12">Other Ways to Join Us</h2>
              
              <div className="grid md:grid-cols-2 gap-12">
                {/* Visionary Partners */}
                <div>
                  <h3 className="text-2xl font-bold mb-2">Visionary Partners</h3>
                  <p className="text-xl font-semibold mb-6 text-accent">$10-20K</p>
                  <p className="text-lg opacity-90">
                    Help shape the residency's bold ideas + receive exclusive access
                  </p>
                </div>

                {/* Creative Collaborators */}
                <div>
                  <h3 className="text-2xl font-bold mb-2">Creative Collaborators</h3>
                  <p className="text-xl font-semibold mb-6 text-accent">$5K+ or in-kind</p>
                  <p className="text-lg opacity-90">
                    Sponsor products or experiences + be part of our culture of courage
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-center"
          >
            <Button 
              variant="default" 
              size="lg" 
              className="text-lg px-12 py-6 h-auto bg-white text-primary hover:bg-white/90"
              onClick={() => window.location.href = 'mailto:hello@edgecity.live?subject=Founding Partnership - Vibe Code Residency'}
            >
              Join the Frontier
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SecretSponsorship;
