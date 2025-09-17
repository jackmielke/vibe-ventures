import { useState, useRef } from "react"
import { ShaderAnimation } from "@/components/ShaderAnimation"
import { ShimmerButton } from "@/components/ui/shimmer-button"

const Vibe = () => {
  const [intensity, setIntensity] = useState(1)
  const shaderRef = useRef<{ increaseIntensity: () => void } | null>(null)

  const handleVibeClick = () => {
    setIntensity(prev => prev + 0.5)
    // Trigger shader intensity increase
    if (shaderRef.current) {
      shaderRef.current.increaseIntensity()
    }
    // Reset after animation
    setTimeout(() => setIntensity(1), 2000)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="relative flex h-[650px] w-full max-w-6xl mx-4 flex-col items-center justify-center overflow-hidden rounded-xl border bg-primary">
        <ShaderAnimation ref={shaderRef} />
        <span className="absolute pointer-events-none z-10 text-center text-7xl leading-none font-semibold tracking-tighter whitespace-pre-wrap text-primary-foreground mb-8">
          vibe
        </span>
        <div className="absolute bottom-8 z-20">
          <ShimmerButton 
            onClick={handleVibeClick}
            className="shadow-2xl"
            shimmerColor="#ffffff"
            background="rgba(255, 255, 255, 0.1)"
          >
            <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white lg:text-lg">
              Intensify Vibe
            </span>
          </ShimmerButton>
        </div>
      </div>
    </div>
  )
}

export default Vibe