import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { WebGLShader } from "@/components/ui/web-gl-shader"

const Robot = () => {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* WebGL Shader Background - Bottom Layer */}
      <div className="absolute inset-0 z-0">
        <WebGLShader />
      </div>
      {/* Fullscreen 3D Scene - Interactive Layer with Zoom */}
      <div className="absolute inset-0 z-10">
        <SplineScene 
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full cursor-grab active:cursor-grabbing"
          enableZoom={true}
          onLoad={(splineApp) => {
            console.log('Spline scene loaded:', splineApp)
          }}
        />
      </div>
      
      {/* Blue overlay effects - Non-interactive */}
      <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply pointer-events-none z-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-blue-800/20 pointer-events-none z-20"></div>
      
      {/* Interactive spotlight - positioned above 3D scene but allows interaction */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <Spotlight
          className="opacity-40"
          size={600}
        />
      </div>
      
      {/* Content overlay - Interactive elements only */}
      <div className="relative z-40 flex flex-col justify-between min-h-screen p-8 pointer-events-none">
        {/* Top content */}
        <div className="flex justify-between items-start">
          <div className="space-y-4 max-w-md">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-200 via-white to-blue-300 bg-clip-text text-transparent">
              Interactive
              <br />
              Blue Robot
            </h1>
            <p className="text-lg text-blue-100/80 leading-relaxed">
              Experience next-generation 3D interaction with our AI-powered robot companion.
            </p>
          </div>
          
          {/* Stats */}
          <div className="hidden md:flex flex-col gap-4 text-right">
            <div className="bg-blue-900/30 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-200">01</div>
              <div className="text-sm text-blue-300/70">Neural Networks</div>
            </div>
            <div className="bg-blue-900/30 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-200">∞</div>
              <div className="text-sm text-blue-300/70">Possibilities</div>
            </div>
          </div>
        </div>

        {/* Bottom content with scroll instructions */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="flex gap-4 pointer-events-auto">
            <button className="px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/25 hover:scale-105">
              Interact Now
            </button>
            <button className="px-8 py-4 border-2 border-blue-300/50 text-blue-100 hover:bg-blue-300/10 font-semibold rounded-lg transition-all duration-300 backdrop-blur-sm">
              Learn More
            </button>
          </div>
          
          {/* Scroll hint */}
          <div className="flex flex-col items-end gap-2">
            <div className="text-xs text-blue-300/80 font-medium">Scroll to zoom • Double-click to reset</div>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-400/40 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-400/40 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative blue elements - Non-interactive */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-pulse pointer-events-none z-20"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-1000 pointer-events-none z-20"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 bg-blue-600/30 rounded-full blur-lg animate-pulse delay-500 pointer-events-none z-20"></div>
      
      {/* Grid overlay for sci-fi effect - Non-interactive */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-20" 
           style={{
             backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
             backgroundSize: '50px 50px'
           }}>
      </div>
    </div>
  );
};

export default Robot;