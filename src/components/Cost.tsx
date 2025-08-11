import { Button } from "@/components/ui/button";

export function Cost() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Costs & Access 🌟
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          We believe great ideas come from diverse backgrounds, so we offer multiple ways to join:
        </p>
        
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8 max-w-2xl mx-auto">
          <p className="text-sm text-accent font-medium">
            💡 Pricing estimates are subject to change as we finalize details. Final costs may be lower.
          </p>
        </div>

        <div className="grid gap-6 max-w-4xl mx-auto mb-8">
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl">👑</div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">Patron Residency</h3>
                  <div className="text-2xl font-bold text-primary">~$4,500 USD</div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Includes everything + enables scholarships for others</p>
                <p className="text-sm text-muted-foreground">Edge City ticket (~$1,400) + month-long housing + meals + community</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => (window.location.href = '/form?tier=patron')}>Apply</Button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎯</div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">Standard Residency</h3>
                  <div className="text-2xl font-bold text-primary">~$2,800 USD</div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">The full experience at regular pricing</p>
                <p className="text-sm text-muted-foreground">Edge City ticket + housing + meals + community</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => (window.location.href = '/form?tier=standard')}>Apply</Button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🔨</div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">Builder Residency</h3>
                  <div className="text-2xl font-bold text-primary">~$1,500 USD</div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Reduced rate for those who help organize/contribute</p>
                <p className="text-sm text-muted-foreground">Same experience with work-trade opportunities</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => (window.location.href = '/form?tier=builder')}>Apply</Button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎓</div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">Scholarship Residency</h3>
                  <div className="text-2xl font-bold text-primary">$0 USD</div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Application-based for exceptional builders</p>
                <p className="text-sm text-muted-foreground">Full access funded by patron members and sponsors</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => (window.location.href = '/form?tier=scholarship')}>Apply</Button>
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