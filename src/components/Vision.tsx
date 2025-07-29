export function Vision() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              The VCR Vision
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-foreground/90">
              Join us in the beautiful mountain town of San Martín de los Andes, where we'll create a vibrant community of technical creators working on projects that push the boundaries of social AI and collective intelligence.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              This isn't a structured conference—it's a carefully designed environment for deep connections, serendipitous collaboration and focused building time with the like-minded and like-hearted!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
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