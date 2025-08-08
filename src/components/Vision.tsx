import { RollingGallery } from "@/components/ui/rolling-gallery";

export function Vision() {
  return (
    <section className="relative py-24 px-4 overflow-hidden" data-section="vision">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/80"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header - consistent with other sections */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Proof of Vibes
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            A living gallery of inspiration from the mountains of Patagonia
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Text content */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-white/90">
              Join us in the beautiful mountain town of <span className="text-accent font-medium">San Martín de los Andes</span>, where we'll create a vibrant community of technical creators working on projects that push the boundaries of social AI gaming and collective intelligence.
            </p>
            <p className="text-lg leading-relaxed text-white/70">
              This is not a retreat. Nor a structured conference. It's a <strong className="text-white">living lab for the future of creation</strong>—an experiment in courage, collective intelligence, and nonlinear leaps.
            </p>
            <p className="text-lg leading-relaxed text-white/70">
              Many of our residents are part of the{" "}
              <a 
                href="https://devconnect.org/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-accent hover:text-primary transition-colors underline underline-offset-4 font-medium"
              >
                DevConnect
              </a>{" "}
              ecosystem, bringing together builders, artists, and visionaries.
            </p>
          </div>

          {/* 3D Gallery */}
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
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card/20 border border-border/30 rounded-xl p-6 hover:border-primary/30 transition-colors backdrop-blur-sm">
            <div className="text-3xl mb-3">🎮</div>
            <h3 className="font-semibold mb-2 text-white">Social Gaming</h3>
            <p className="text-sm text-white/60">Multiplayer experiences</p>
          </div>
          <div className="bg-card/20 border border-border/30 rounded-xl p-6 hover:border-accent/30 transition-colors backdrop-blur-sm">
            <div className="text-3xl mb-3">🧠</div>
            <h3 className="font-semibold mb-2 text-white">Collective AI</h3>
            <p className="text-sm text-white/60">Shared intelligence</p>
          </div>
          <div className="bg-card/20 border border-border/30 rounded-xl p-6 hover:border-secondary/30 transition-colors backdrop-blur-sm">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="font-semibold mb-2 text-white">Magical Vibes</h3>
            <p className="text-sm text-white/60">Embrace the unexpected</p>
          </div>
        </div>
      </div>
    </section>
  );
}