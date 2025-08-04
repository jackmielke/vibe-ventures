export function Included() {
  const included = [
    {
      icon: "🏠",
      title: "Shared accommodations",
      description: "Stay in a vibey community house designed for collaboration"
    },
    {
      icon: "🥗",
      title: "Daily healthy lunch",
      description: "Nutritious meals with the community to fuel your creativity"
    },
    {
      icon: "🚀",
      title: "Fast internet & workspace",
      description: "Productive work environment with all the connectivity you need"
    },
    {
      icon: "🛠️",
      title: "Cutting-edge tools",
      description: "Free month-long access to Replit, Wispr Flow, Windsurf, and more"
    },
    {
      icon: "🧠",
      title: "Brilliant minds",
      description: "A curated community of technical innovators and builders"
    },
    {
      icon: "🎭",
      title: "Trickster vibes",
      description: "Hidden easter eggs and delightful chaos sprinkled throughout your experience"
    }
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              What's Included
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to focus on building amazing projects in a supportive community environment.
          </p>
          <div className="w-24 h-1 bg-gradient-secondary mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {included.map((item, index) => (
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