import { ShaderAnimation } from "@/components/ShaderAnimation"

const Vibe = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="relative flex h-[650px] w-full max-w-6xl mx-4 flex-col items-center justify-center overflow-hidden rounded-xl border bg-primary">
        <ShaderAnimation />
        <span className="absolute pointer-events-none z-10 text-center text-7xl leading-none font-semibold tracking-tighter whitespace-pre-wrap text-primary-foreground">
          vibe
        </span>
      </div>
    </div>
  )
}

export default Vibe