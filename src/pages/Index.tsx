import { Hero } from "@/components/Hero";
import { VisionCinematic } from "@/components/VisionCinematic";
import { Experience } from "@/components/Experience";
import { Included } from "@/components/Included";
import { WhoIsThisFor } from "@/components/WhoIsThisFor";
import { Location } from "@/components/Location";
import { Cost } from "@/components/Cost";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <div data-section="vision"><VisionCinematic /></div>
      <div data-section="experience"><Experience /></div>
      <div data-section="included"><Included /></div>
      <div data-section="who-is-this-for"><WhoIsThisFor /></div>
      <div data-section="location"><Location /></div>
      <div data-section="cost"><Cost /></div>
      <Footer />
    </div>
  );
};

export default Index;
