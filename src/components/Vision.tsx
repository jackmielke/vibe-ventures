import { RollingGallery } from "@/components/ui/rolling-gallery";

export function Vision() {
  return (
    <section className="relative py-32 px-4 overflow-hidden min-h-screen flex items-center" data-section="vision">
      {/* Ambient gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/5"></div>
      
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Proof of Vibes
            </span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-primary mx-auto mb-12 rounded-full"></div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A living gallery of inspiration from the mountains of Patagonia
          </p>
        </div>

        {/* Expansive gallery section */}
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <p className="text-xl leading-relaxed text-foreground/90 font-light">
                Join us in the beautiful mountain town of <span className="text-accent font-medium">San Martín de los Andes</span>, where we'll create a vibrant community of technical creators working on projects that push the boundaries of social AI gaming and collective intelligence.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                This is not a retreat. Nor a structured conference. It's a <strong className="text-primary">living lab for the future of creation</strong>—an experiment in courage, collective intelligence, and nonlinear leaps.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Many of our residents are part of the{" "}
                <a 
                  href="https://devconnect.org/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-accent hover:text-primary transition-all duration-300 underline underline-offset-4 hover:underline-offset-8 font-medium"
                >
                  DevConnect
                </a>{" "}
                ecosystem, bringing together builders, artists, and visionaries.
              </p>
            </div>

            {/* Vibes stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="text-center p-6 bg-card/50 border border-border/50 rounded-2xl backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                <div className="text-4xl mb-2">🎮</div>
                <h3 className="font-bold text-lg">Social Gaming</h3>
                <p className="text-sm text-muted-foreground">Multiplayer experiences</p>
              </div>
              <div className="text-center p-6 bg-card/50 border border-border/50 rounded-2xl backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
                <div className="text-4xl mb-2">🧠</div>
                <h3 className="font-bold text-lg">Collective AI</h3>
                <p className="text-sm text-muted-foreground">Shared intelligence</p>
              </div>
            </div>
          </div>

          {/* Expansive 3D gallery */}
          <div className="lg:col-span-3 relative">
            <div className="relative">
              <RollingGallery 
                images={[
                  "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
                  "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
                  "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
                  "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
                  "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png",
                  "/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png",
                  "/lovable-uploads/d3bf9264-00ed-4361-9aa1-df2dc55ffd1c.png",
                  "/lovable-uploads/e320731f-a0c9-4259-bd7f-624689806a16.png"
                ]}
                autoplay={true}
                pauseOnHover={true}
              />
              
              {/* Ambient glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-accent/10 rounded-3xl pointer-events-none"></div>
            </div>
            
            {/* Floating inspiration cards */}
            <div className="absolute -bottom-8 -left-8 bg-card/90 border border-border/50 rounded-2xl p-4 backdrop-blur-sm transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
              <div className="text-2xl mb-1">✨</div>
              <p className="text-sm font-medium">Magical Vibes</p>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-card/90 border border-border/50 rounded-2xl p-4 backdrop-blur-sm transform rotate-[3deg] hover:rotate-0 transition-transform duration-300">
              <div className="text-2xl mb-1">🏔️</div>
              <p className="text-sm font-medium">Mountain Magic</p>
            </div>
          </div>
        </div>

        {/* Interactive vibes indicators */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 bg-card/30 border border-border/30 rounded-full px-8 py-4 backdrop-blur-sm">
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            <span className="text-muted-foreground">Live from the mountains</span>
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse delay-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
}