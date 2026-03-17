import { useEffect, useRef } from "react";
import ApplicationForm from "@/components/ApplicationForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const Form = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Fixed Background - same cloudy video as Home */}
      <div className="fixed inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.7) saturate(1.1)" }}
        >
          <source src="/videos/edge-bg.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{ backgroundImage: "url('/images/cloud-bg.png')", filter: "brightness(1) saturate(1.2)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="fixed top-4 left-4 z-50">
          <Button
            variant="outline"
            size="sm"
            onClick={() => (window.location.href = "/")}
            className="bg-white/5 backdrop-blur-md border-white/20 hover:bg-white/10 text-white"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Site
          </Button>
        </div>
        <ApplicationForm />
      </div>
    </div>
  );
};

export default Form;
