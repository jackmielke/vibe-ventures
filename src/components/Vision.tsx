export function Vision() {
  return <section className="relative py-32 px-4 overflow-hidden" data-section="vision">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100/20 via-amber-50/10 to-red-100/20"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Opening story */}
        <div className="text-center mb-20">
          <div className="inline-block mb-8 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-orange-200/50">
            <span className="text-sm font-medium text-orange-800">Our Vision</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-12 text-foreground">Picture this: after your morning run and cold plunge, you see your friend testing the AI agent you shared yesterday...</h2>
          
          <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground max-w-4xl mx-auto">
            You bump into neighbors from another residency, discuss daily plans, and invite them to your evening fireside chat.
          </p>
        </div>

        {/* Main vision image - inspired by autumn village */}
        <div className="relative mb-20">
          <div className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-orange-200 via-amber-100 to-red-200 relative" style={{
          backgroundImage: `url('/lovable-uploads/aa2f80c4-2998-4aa4-bc63-5df5fc287d53.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Floating text overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-8 bg-black/40 backdrop-blur-sm rounded-xl border border-white/20">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  A Living Lab for the Future of Creation
                </h3>
                <p className="text-lg md:text-xl">Where community meets AI & crypto</p>
              </div>
            </div>
            
            {/* Location indicator */}
            <div className="absolute bottom-4 right-4">
              <div className="px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full border border-white/20">
                <span className="text-xs text-white/80">Aerial + AI view of San Martín de los Andes, Argentina</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core content - easily editable */}
        <div className="flex justify-center">
          <div className="space-y-8 max-w-2xl text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Not a retreat. Not a conference.
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">This is a living lab in the heart of Patagonia; where morning coffees turn into breakthrough conversations, and where the mountains witness ideas that reshape how we build together.</p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Build at the speed of intuition.</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">The way we build is changing. The gatekeepers are fading. We're not looking for permission...we're building from the vibe up.</p>
            </div>
          </div>
        </div>
      </div>
    </section>;
}