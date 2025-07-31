import { PatagoniaNavigation } from "@/components/PatagoniaNavigation";
import { PatagoniaHero } from "@/components/PatagoniaHero";
import { PatagoniaContent } from "@/components/PatagoniaContent";

const Patagonia = () => {
  return (
    <div className="min-h-screen bg-white">
      <PatagoniaNavigation />
      <PatagoniaHero />
      <PatagoniaContent />
    </div>
  );
};

export default Patagonia;