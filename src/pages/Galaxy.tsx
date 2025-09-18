import Particles from '@/components/ui/Particles';

export default function Galaxy() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-purple-900/20 to-black overflow-hidden">
      <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
        <Particles
          particleColors={['#ffffff', '#8b5cf6', '#3b82f6', '#06b6d4']}
          particleCount={300}
          particleSpread={15}
          speed={0.08}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
          sizeRandomness={2}
          cameraDistance={25}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-6">
            <h1 className="text-6xl md:text-8xl font-bold text-white">
              Galaxy
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl">
              Move your cursor to explore the cosmic dance of particles
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}