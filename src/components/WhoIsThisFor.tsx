export function WhoIsThisFor() {
  const areas = [
    {
      title: "AI agents",
      description: "Building autonomous systems and intelligent assistants",
      gradient: "from-primary to-primary/70"
    },
    {
      title: "Community Building",
      description: "Creating platforms and tools for human connection",
      gradient: "from-secondary to-secondary/70"
    },
    {
      title: "VR / 3D Worlds", 
      description: "Immersive experiences and virtual environments",
      gradient: "from-accent to-accent/70"
    },
    {
      title: "Vibes",
      description: "The ineffable magic that makes communities special",
      gradient: "from-primary to-accent"
    },
    {
      title: "Community AI / Collective intelligence",
      description: "Systems that amplify human collaboration and decision-making",
      gradient: "from-accent to-secondary"
    },
    {
      title: "Cutting edge development",
      description: "Context engineering, AI-assisted development, and next-gen tools",
      gradient: "from-secondary to-primary"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Who Is This For?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            This residency is designed for people working at the intersection of technology and human connection. 
            We're looking for builders who want to make deep connections while working on meaningful projects.
          </p>
          <div className="w-24 h-1 bg-gradient-nature mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {areas.map((area, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden bg-card border border-border rounded-2xl p-6 hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${area.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {area.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block bg-card border border-border rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Perfect for builders who want to
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Connect deeply", "Build meaningfully", "Share knowledge", "Push boundaries", "Create magic"].map((item, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-gradient-primary text-primary-foreground rounded-full text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}