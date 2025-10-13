import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { SponsorForm } from "@/components/SponsorForm";
const Sponsorship = () => {
  return <div className="min-h-screen bg-gradient-hero overflow-x-hidden">
      <div className="container mx-auto px-4 py-12 sm:py-24 max-w-full">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1
      }} className="max-w-4xl mx-auto text-center w-full">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 sm:mb-8 px-2 break-words">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Partnership
            </span>
            <br />
            <span className="text-foreground">Opportunities</span>
          </h1>
          
          <div className="prose prose-base sm:prose-lg max-w-3xl mx-auto text-muted-foreground mb-8 sm:mb-12 px-4">
            <p className="text-base sm:text-xl leading-relaxed break-words">We're inviting visionary partners to join us at the edge of what's possible. This residency is more than a sponsorship—it's a chance to be the founding backer of a frontier experiment in courage, creation, and collective magic.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = 'mailto:hello@edgecity.live?subject=Sponsorship Inquiry - Vibe Code Residency'}>
              Get in Touch
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
          </div>

          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 1,
          delay: 0.3
        }}>
            <SponsorForm />
          </motion.div>
        </motion.div>
      </div>
    </div>;
};
export default Sponsorship;