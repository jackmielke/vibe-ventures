import { Hero } from "@/components/Hero";
import { Vision } from "@/components/Vision";
import { Experience } from "@/components/Experience";
import { Included } from "@/components/Included";
import { WhoIsThisFor } from "@/components/WhoIsThisFor";
import { Location } from "@/components/Location";
import { Cost } from "@/components/Cost";
import ApplicationForm from "@/components/ApplicationForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Hero />
      <Vision />
      <Experience />
      <Included />
      <WhoIsThisFor />
      <Location />
      <Cost />
      <ApplicationForm />
      <Footer />
    </div>
  );
};

export default Index;
