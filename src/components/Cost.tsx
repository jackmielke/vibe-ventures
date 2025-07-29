import { Button } from "@/components/ui/button";

export function Cost() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Investment
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-elegant transition-all duration-300">
            <div className="text-3xl mb-4">🏠</div>
            <h3 className="text-2xl font-bold mb-2 text-foreground">Accommodation</h3>
            <div className="text-4xl font-bold text-primary mb-2">$1,200</div>
            <p className="text-muted-foreground">per room for the month-long stay</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-elegant transition-all duration-300">
            <div className="text-3xl mb-4">🎫</div>
            <h3 className="text-2xl font-bold mb-2 text-foreground">Edge Patagonia</h3>
            <div className="text-4xl font-bold text-secondary mb-2">$1,000</div>
            <p className="text-muted-foreground">for the Edge Patagonia ticket</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 mb-12">
          <div className="text-4xl mb-4">💝</div>
          <h3 className="text-2xl font-bold mb-4 text-foreground">Sponsorship Opportunities</h3>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We are exploring sponsorships and support from aligned partners to help reduce costs for participants. 
            Reach out if you're interested in supporting this unique community experience.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto">
              Apply for Residency
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
              Explore Sponsorship
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Limited spots available • Rolling admissions • Apply early for best consideration
          </p>
        </div>
      </div>
    </section>
  );
}