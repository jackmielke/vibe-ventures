export function Vision() {
  return (
    <section className="relative py-32 px-4 overflow-hidden" data-section="vision">
      {/* Hero mountain background - more prominent */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "url('/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      ></div>
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Our Vision
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-primary mx-auto mb-12"></div>
          <p className="text-xl md:text-2xl leading-relaxed text-foreground/90 max-w-4xl mx-auto">
            Under the constellation-lit skies of San Martín de los Andes, we're creating a vibrant community of technical creators pushing the boundaries of social AI and collective intelligence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
              <p className="text-lg leading-relaxed text-foreground/90 mb-6">
                This is not a retreat. Nor a structured conference. It's a <strong className="text-primary">living lab for the future of creation</strong>—an experiment in courage, collective intelligence, and nonlinear leaps.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Many of our residents are part of the{" "}
                <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-primary transition-colors underline font-medium">
                  DevConnect
                </a>{" "}
                ecosystem, bringing together builders from across the decentralized web.
              </p>
            </div>
            
            <div className="text-center">
              <a 
                href="/gallery" 
                className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors font-medium text-lg"
              >
                Explore Our Vibe Board →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">🏔️</div>
              <h3 className="font-bold text-xl mb-3">Mountain Setting</h3>
              <p className="text-muted-foreground">Inspiring Patagonian landscapes beneath starlit skies</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:border-accent/40 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-xl mb-3">Deep Connections</h3>
              <p className="text-muted-foreground">Like-minded builders creating lasting bonds</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:border-secondary/40 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-xl mb-3">Social Tech</h3>
              <p className="text-muted-foreground">AI & collective intelligence innovation</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-bold text-xl mb-3">Magical Weird</h3>
              <p className="text-muted-foreground">Embrace the unexpected and extraordinary</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}