import { SimpleGallery } from "@/components/ui/simple-gallery";

export function Vision() {
  return (
    <section className="relative py-24 px-4 overflow-hidden" data-section="vision">
      {/* Parallax mountain background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url('/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          transform: 'translateZ(0)', // Force hardware acceleration
        }}
      ></div>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Our Vision
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-6">
            <p className="text-lg leading-relaxed text-foreground/90 italic">
              Picture this: after your morning run and cold plunge, you see your friend testing the AI you improved yesterday. You bump into neighbors from another residency, discuss daily plans, and invite them to your evening fireside chat...
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              This is not a retreat. Nor a structured conference. It's a <strong>living lab for the future of creation</strong> in the heart of Patagonia—where wholesome community vibes meet cutting-edge AI, where morning coffees turn into breakthrough conversations, and where the mountains witness ideas that reshape how we build together.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground/80">
              Many of our residents are part of the{" "}
              <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-primary transition-colors underline">
                DevConnect
              </a>{" "}
              ecosystem, bringing their expertise in social AI and collective intelligence to this magically weird mountain experiment.
            </p>
          </div>

          <div className="lg:col-span-1 relative">
            <SimpleGallery 
              images={[
                "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
                "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
                "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
                "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
                "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png"
              ]}
              autoplay={true}
              interval={2000}
            />
          </div>

          <div className="lg:col-span-1 grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
              <div className="text-3xl mb-3">🏔️</div>
              <h3 className="font-semibold mb-2">Mountain Setting</h3>
              <p className="text-sm text-muted-foreground">Inspiring Patagonian landscape</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 hover:border-accent/30 transition-colors">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="font-semibold mb-2">Deep Connections</h3>
              <p className="text-sm text-muted-foreground">Like-minded builders</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 hover:border-secondary/30 transition-colors">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="font-semibold mb-2">Social Tech</h3>
              <p className="text-sm text-muted-foreground">AI & collective intelligence</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
              <div className="text-3xl mb-3">✨</div>
              <h3 className="font-semibold mb-2">Magical Weird</h3>
              <p className="text-sm text-muted-foreground">Embrace the unexpected</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}