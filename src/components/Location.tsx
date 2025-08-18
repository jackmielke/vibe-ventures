export function Location() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Location
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mb-8"></div>
            
            <div className="space-y-6">
              <p className="text-xl text-foreground leading-relaxed">
                <span className="font-semibold text-primary">San Martín de los Andes</span> is a charming mountain town in Patagonia, Argentina, known for its stunning natural beauty, outdoor activities, and relaxed atmosphere.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                The perfect setting for creative work and community building, surrounded by pristine lakes, snow-capped mountains, and endless opportunities for inspiration.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🏔️</div>
                  <div className="text-sm font-medium">Andes Mountains</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🏞️</div>
                  <div className="text-sm font-medium">Pristine Lakes</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🌲</div>
                  <div className="text-sm font-medium">Ancient Forests</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🎿</div>
                  <div className="text-sm font-medium">Adventure Sports</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl overflow-hidden border border-border">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🗺️</div>
                  <div className="text-2xl font-bold text-foreground">San Martín de los Andes</div>
                  <div className="text-lg text-muted-foreground">Patagonia, Argentina</div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Perfect for creating
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-accent rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}