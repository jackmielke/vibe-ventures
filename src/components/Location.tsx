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

          <div className="relative group">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl overflow-hidden border border-border relative hover:scale-105 transition-all duration-500 cursor-pointer">
              {/* Animated background patterns */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 left-4 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute top-12 right-8 w-1 h-1 bg-secondary rounded-full animate-pulse delay-300"></div>
                <div className="absolute bottom-8 left-12 w-3 h-3 bg-accent rounded-full animate-pulse delay-700"></div>
                <div className="absolute bottom-16 right-4 w-1.5 h-1.5 bg-primary rounded-full animate-pulse delay-1000"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-8 left-8 w-8 h-8 border border-primary/30 rounded-full animate-bounce delay-100"></div>
                <div className="absolute bottom-12 right-12 w-6 h-6 border border-secondary/40 rounded-full animate-bounce delay-500"></div>
              </div>

              <div className="w-full h-full flex items-center justify-center relative z-10">
                <div className="text-center space-y-4 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="text-6xl animate-bounce hover:animate-spin transition-all duration-300">🗺️</div>
                  <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">San Martín de los Andes</div>
                  <div className="text-lg text-muted-foreground">Patagonia, Argentina</div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm group-hover:bg-primary/10 transition-all duration-300">
                    <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                    Perfect for creating
                  </div>
                  
                  {/* Interactive coordinates display */}
                  <div className="text-xs text-muted-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    40.1573°S, 71.3533°W
                  </div>
                </div>
              </div>
              
              {/* Ripple effect on hover */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-2 border border-primary/20 rounded-3xl animate-ping"></div>
              </div>
            </div>
            
            {/* Enhanced decorative elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-full opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-accent rounded-full opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-r from-secondary/30 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-1/4 -left-8 w-10 h-10 bg-gradient-to-l from-primary/30 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
}