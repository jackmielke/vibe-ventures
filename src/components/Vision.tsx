import { RollingGallery } from "@/components/ui/rolling-gallery";

export function Vision() {
  return (
    <section className="py-24 px-4" data-section="vision">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              The VCR Vision
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-6">
            <p className="text-lg leading-relaxed text-foreground/90">
              Join us in the beautiful mountain town of San Martín de los Andes, where we'll create a vibrant community of technical creators working on projects that push the boundaries of social AI and collective intelligence.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              This is not a retreat. Nor a structured conference. It's a <strong>living lab for the future of creation</strong>—an experiment in courage, collective intelligence, and nonlinear leaps.
            </p>
          </div>

          <div className="lg:col-span-1 relative">
            <RollingGallery autoplay={true} pauseOnHover={true} />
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