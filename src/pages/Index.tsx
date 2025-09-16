import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { VibeGallery } from "@/components/VibeGallery";
import { Vision } from "@/components/Vision";
import { Included } from "@/components/Included";
import { WhoIsThisFor } from "@/components/WhoIsThisFor";
import { Location } from "@/components/Location";
import { Cost } from "@/components/Cost";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PaymentSuccessModal } from "@/components/PaymentSuccessModal";

const Index = () => {
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const paymentStatus = urlParams.get('payment');
    const sessionIdParam = urlParams.get('session_id');
    
    if (paymentStatus === 'success' && sessionIdParam) {
      setSessionId(sessionIdParam);
      setShowPaymentSuccess(true);
      // Clean up URL
      window.history.replaceState({}, '', '/');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <VibeGallery />
      <div data-section="vision"><Vision /></div>
      
      <div data-section="included"><Included /></div>
      <div data-section="who-is-this-for"><WhoIsThisFor /></div>
      <div data-section="location"><Location /></div>
      {/* <div data-section="cost"><Cost /></div> */}
      <Footer />
      
      <PaymentSuccessModal 
        isOpen={showPaymentSuccess}
        onClose={() => setShowPaymentSuccess(false)}
        sessionId={sessionId}
      />
    </div>
  );
};

export default Index;
