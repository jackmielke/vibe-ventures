export function Included() {
  const expectations = [
    {
      icon: "💻",
      title: "Daily co-working sessions",
      description: "Sharing the latest tools and techniques"
    },
    {
      icon: "🎯",
      title: "Demo days",
      description: "Showcase your builds to the community"
    },
    {
      icon: "🌲",
      title: "Natural environment",
      description: "Perfect for thinking and creating with Edge City diversity of ideas"
    },
    {
      icon: "📱",
      title: "QR codes everywhere",
      description: "But not boring ones! Interactive experiences throughout"
    },
    {
      icon: "🥗",
      title: "Community lunches",
      description: "Connect and share ideas over great food"
    },
    {
      icon: "🛠️",
      title: "Cutting-edge tools",
      description: "Free access to Replit, Wispr Flow, Windsurf, and more"
    },
    {
      icon: "🏠",
      title: "Shared accommodations",
      description: "Stay in a vibey community house designed for collaboration"
    },
    {
      icon: "🚀",
      title: "Fast internet & workspace",
      description: "Productive work environment with all the connectivity you need"
    },
    {
      icon: "🧠",
      title: "Brilliant minds",
      description: "A curated community of technical innovators and builders"
    },
    {
      icon: "✨",
      title: "Magical weird",
      description: "Embrace the unexpected and unconventional"
    }
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              What to Expect
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The daily rhythm and experiences that make this community special.
          </p>
          <div className="w-24 h-1 bg-gradient-secondary mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {expectations.map((item, index) => (
            <div 
              key={index}
              className="flex items-start gap-6 p-6 bg-card border border-border rounded-2xl hover:shadow-elegant hover:border-secondary/30 transition-all duration-300"
            >
              <div className="text-4xl flex-shrink-0 mt-1">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}