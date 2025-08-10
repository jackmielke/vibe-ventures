import { Mountain, Users, Zap, Sparkles } from "lucide-react";

export function Vision() {
  return (
    <section className="relative py-32 px-4 overflow-hidden" data-section="vision">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100/20 via-amber-50/10 to-red-100/20"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Opening story */}
        <div className="text-center mb-20">
          <div className="inline-block mb-8 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-orange-200/50">
            <span className="text-sm font-medium text-orange-800">Our Vision</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-12 text-foreground">
            Picture this: after your morning run and cold plunge, you see your friend testing the AI you improved yesterday...
          </h2>
          
          <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground max-w-4xl mx-auto">
            You bump into neighbors from another residency, discuss daily plans, and invite them to your evening fireside chat.
          </p>
        </div>

        {/* Main vision image - inspired by autumn village */}
        <div className="relative mb-20">
          <div 
            className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-orange-200 via-amber-100 to-red-200 relative"
            style={{
              backgroundImage: `url('/lovable-uploads/0229c37c-3dd5-4a47-b21a-21ffb0c03f28.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Floating text overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-8 bg-black/40 backdrop-blur-sm rounded-xl border border-white/20">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  A Living Lab for the Future of Creation
                </h3>
                <p className="text-lg md:text-xl">
                  Where wholesome community vibes meet cutting-edge AI
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core content - easily editable */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Not a retreat. Not a conference.
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                This is a living lab in the heart of Patagonia—where morning coffees turn into breakthrough conversations, and where the mountains witness ideas that reshape how we build together.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                For creators who code the future
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Many of our residents are part of the{" "}
                <a href="https://devconnect.org/" target="_blank" rel="noopener noreferrer" 
                   className="text-accent hover:text-primary transition-colors underline font-medium">
                  DevConnect
                </a>{" "}
                ecosystem, bringing expertise in social AI and collective intelligence to this magically weird mountain experiment.
              </p>
            </div>
          </div>

          {/* Key features */}
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-orange-200/30 hover:border-orange-300/50 transition-colors">
              <Mountain className="w-8 h-8 mx-auto mb-4 text-orange-600" />
              <h4 className="font-semibold mb-2 text-foreground">Mountain Setting</h4>
              <p className="text-sm text-muted-foreground">Inspiring Patagonian landscape</p>
            </div>
            
            <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-orange-200/30 hover:border-orange-300/50 transition-colors">
              <Users className="w-8 h-8 mx-auto mb-4 text-orange-600" />
              <h4 className="font-semibold mb-2 text-foreground">Deep Connections</h4>
              <p className="text-sm text-muted-foreground">Like-minded builders</p>
            </div>
            
            <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-orange-200/30 hover:border-orange-300/50 transition-colors">
              <Zap className="w-8 h-8 mx-auto mb-4 text-orange-600" />
              <h4 className="font-semibold mb-2 text-foreground">Social Tech</h4>
              <p className="text-sm text-muted-foreground">AI & collective intelligence</p>
            </div>
            
            <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-orange-200/30 hover:border-orange-300/50 transition-colors">
              <Sparkles className="w-8 h-8 mx-auto mb-4 text-orange-600" />
              <h4 className="font-semibold mb-2 text-foreground">Magical Weird</h4>
              <p className="text-sm text-muted-foreground">Embrace the unexpected</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}