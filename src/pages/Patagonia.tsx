import { PatagoniaNavigation } from "@/components/PatagoniaNavigation";
import { PatagoniaHero } from "@/components/PatagoniaHero";

const Patagonia = () => {
  return (
    <div className="min-h-screen bg-white">
      <PatagoniaNavigation />
      <PatagoniaHero />
      
      {/* Placeholder for additional content sections */}
      <div className="min-h-screen bg-gradient-to-b from-white to-stone-grey-light/20 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-6xl text-twilight-navy mb-8">
            A Portal at the Edge of the World
          </h2>
          <p className="text-lg md:text-xl text-stone-grey leading-relaxed">
            Content sections will be added here as you provide the text for this immersive journey through Patagonia.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Patagonia;