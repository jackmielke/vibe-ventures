import { Button } from "@/components/ui/button";

export function Cost() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Join Edge Patagonia
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          We're making it super convenient to attend <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="text-foreground font-bold hover:text-primary transition-colors underline">Edge Patagonia</a> while living 
          with an amazing community of builders, creators, and friends who share your vision.
        </p>

        <div className="bg-card border border-border rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
          <div className="text-4xl mb-4 text-center">🎯</div>
          <h3 className="text-2xl font-bold mb-4 text-center text-foreground">What You Get</h3>
          <div className="space-y-4 text-left">
            <div className="flex items-start gap-3">
              <div className="text-lg">🎫</div>
              <div>
                <div className="font-semibold text-foreground">Edge Patagonia Ticket - $1,000</div>
                <div className="text-sm text-muted-foreground">Your pass to the main event</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-lg">🏠</div>
              <div>
                <div className="font-semibold text-foreground">Curated Community Living - $1,200</div>
                <div className="text-sm text-muted-foreground">Month-long stay with like-minded builders</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-lg">✨</div>
              <div>
                <div className="font-semibold text-foreground">The Magic - Priceless</div>
                <div className="text-sm text-muted-foreground">Deep connections, collaboration, and community</div>
              </div>
            </div>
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
            <Button variant="default" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = '/form'}>
              Apply for Residency
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto" onClick={() => window.location.href = '/sponsorship'}>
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