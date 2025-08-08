import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { SponsorForm } from "@/components/SponsorForm";
const Sponsorship = () => {
  return <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-24">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1
      }} className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Partner
            </span>
            <br />
            <span className="text-foreground">With Us</span>
          </h1>
          
          <div className="prose prose-lg max-w-3xl mx-auto text-muted-foreground mb-12">
            <p className="text-xl leading-relaxed">Help bring this experiment in courage, creation, and collective magic to life. We're seeking dynamic partners who want to share in building the future of AI-powered creation in a society incubator setting.</p>
            <p className="text-lg leading-relaxed mt-6">We're seeking $100K in partnership support to make this vision a reality.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = 'mailto:jackseymielke@gmail.com?subject=Partnership Inquiry - Vibe Code Residency'}>
              Email jackseymielke@gmail.com
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = 'https://calendly.com/jackcmielke'}>
              Schedule a Call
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