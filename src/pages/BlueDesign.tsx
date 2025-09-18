import { Component } from "@/components/ui/raycast-animated-background";

const BlueDesign = () => {
  return (
    <div className="min-h-screen bg-blue-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Component />
      </div>
      
      {/* Blue Overlay for theme */}
      <div className="absolute inset-0 bg-blue-600/20 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen text-white">
        <div className="text-center space-y-8 px-8">
          <h1 className="text-6xl lg:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-blue-200 to-blue-400 bg-clip-text text-transparent">
              Blue
            </span>
            <br />
            <span className="text-white">Design</span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Testing out blue-themed designs with animated backgrounds
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg hover:shadow-blue-500/25">
              Primary Action
            </button>
            <button className="px-8 py-4 border-2 border-blue-300 text-blue-100 hover:bg-blue-300/10 font-semibold rounded-lg transition-colors duration-300">
              Secondary Action
            </button>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-300/10 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-blue-500/30 rounded-full blur-lg"></div>
      </div>
    </div>
  );
};

export default BlueDesign;