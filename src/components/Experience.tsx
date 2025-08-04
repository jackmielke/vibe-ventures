export function Experience() {
  const experiences = [
    {
      icon: "💻",
      title: "Daily co-working sessions",
      description: "Sharing the latest tools and techniques",
      color: "primary"
    },
    {
      icon: "🍽️",
      title: "Community lunches",
      description: "Connect and share ideas over great food",
      color: "secondary"
    },
    {
      icon: "🎯",
      title: "Demo days",
      description: "Showcase your builds to the community",
      color: "accent"
    },
    {
      icon: "🌲",
      title: "Natural environment",
      description: "Perfect for thinking and creating with Edge City diversity of ideas",
      color: "nature"
    },
    {
      icon: "📱",
      title: "QR codes everywhere",
      description: "But not boring ones! Interactive experiences throughout",
      color: "primary"
    },
    {
      icon: "🏆",
      title: "Major hackathon",
      description: "We're hosting at least one epic hackathon during the residency",
      color: "secondary"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Community Experience
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Immerse yourself in a carefully curated environment designed for collaboration, learning, and building meaningful connections.
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((item, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 hover:shadow-elegant hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 border border-accent/20">
            <span className="text-accent font-semibold">Bonus:</span>
            <span className="text-foreground">Well-positioned before <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-primary transition-colors underline">DevConnect</a> in Buenos Aires</span>
          </div>
        </div>
      </div>
    </section>
  );
}