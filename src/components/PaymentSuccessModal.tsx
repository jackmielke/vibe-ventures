import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Sparkles, Zap, Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionId: string | null;
}

export const PaymentSuccessModal = ({ isOpen, onClose, sessionId }: PaymentSuccessModalProps) => {
  const [orderData, setOrderData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (isOpen && sessionId) {
      verifyPaymentAndSendEmail();
      // Trigger celebration effects
      setTimeout(() => {
        triggerConfetti();
      }, 500);
    }
  }, [isOpen, sessionId]);

  const triggerConfetti = async () => {
    const confetti = (await import('canvas-confetti')).default;
    
    // Multiple confetti bursts for celebration
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
      }));
    }, 250);
  };

  const verifyPaymentAndSendEmail = async () => {
    if (!sessionId) return;
    
    try {
      // Verify payment
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('stripe_session_id', sessionId)
        .eq('status', 'paid')
        .single();

      if (data && !error) {
        setOrderData(data);
        
        // Send confirmation email
        try {
          const { error: emailError } = await supabase.functions.invoke('send-confirmation-email', {
            body: { 
              email: data.email,
              orderId: data.id,
              amount: data.amount
            }
          });
          
          if (!emailError) {
            setEmailSent(true);
          }
        } catch (emailError) {
          console.error('Email sending failed:', emailError);
        }
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      toast({
        title: "Verification Error",
        description: "We couldn't verify your payment, but don't worry - you're still in! Check your email for confirmation.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-background via-background to-primary/5 border-primary/20">
        <div className="text-center space-y-6 p-4">
          {/* Animated Success Icon */}
          <div className="relative mx-auto w-20 h-20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle className="h-10 w-10 text-white animate-bounce" />
            </div>
            <div className="absolute -top-2 -right-2">
              <Sparkles className="h-6 w-6 text-yellow-400 animate-spin" />
            </div>
            <div className="absolute -bottom-1 -left-1">
              <Zap className="h-5 w-5 text-blue-400 animate-pulse" />
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-3">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
              Welcome to the Vibe! 🔥
            </h2>
            <p className="text-lg text-muted-foreground">
              You're officially part of the <span className="font-bold text-primary">Vibe Code Residency</span> family!
            </p>
          </div>

          {/* Order Info */}
          {orderData && (
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 border border-primary/10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Order:</span>
                <span className="font-mono text-sm">{orderData.id.slice(0, 8)}...</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Amount:</span>
                <span className="font-bold text-primary">${(orderData.amount / 100).toFixed(2)}</span>
              </div>
              {emailSent && (
                <div className="flex items-center justify-center gap-2 text-green-600 text-sm">
                  <CheckCircle className="h-4 w-4" />
                  Confirmation email sent!
                </div>
              )}
            </div>
          )}

          {/* Exciting Message */}
          <div className="space-y-3 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
            <div className="flex items-center justify-center gap-2">
              <Heart className="h-5 w-5 text-red-500 animate-pulse" />
              <span className="font-semibold">Get Ready!</span>
              <Heart className="h-5 w-5 text-red-500 animate-pulse" />
            </div>
            <p className="text-sm text-muted-foreground">
              30 days of coding magic, incredible connections, and unforgettable experiences await you in Edge City, CA.
            </p>
            <p className="text-xs text-muted-foreground">
              We'll be in touch with all the details soon. Check your email! 📧
            </p>
          </div>

          {/* Action Button */}
          <Button 
            onClick={onClose}
            size="lg"
            className="w-full text-lg py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Let's Go!
            <Sparkles className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};