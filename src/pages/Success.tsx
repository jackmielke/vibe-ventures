import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2, CheckCircle } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address")
});

const Success = () => {
  const [step, setStep] = useState<'email' | 'confirmed'>('email');
  const [orderData, setOrderData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" }
  });

  // Check URL for session_id and auto-lookup if present
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    
    if (sessionId) {
      // Auto-lookup order by session ID
      checkOrderBySessionId(sessionId);
    }
  }, []);

  const checkOrderBySessionId = async (sessionId: string) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('stripe_session_id', sessionId)
        .eq('status', 'paid')
        .single();

      if (data && !error) {
        setOrderData(data);
        setStep('confirmed');
        // Trigger confetti
        const confetti = (await import('canvas-confetti')).default;
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (error) {
      console.error('Error auto-checking order:', error);
    }
  };

  const handleEmailSubmit = async (values: z.infer<typeof emailSchema>) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('email', values.email.toLowerCase())
        .eq('status', 'paid')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        toast({
          title: "Error",
          description: "There was an error looking up your order. Please try again.",
          variant: "destructive"
        });
        return;
      }

      if (!data) {
        toast({
          title: "Order not found",
          description: "We couldn't find a completed order with that email address. Please check your email or contact support.",
          variant: "destructive"
        });
        return;
      }

      setOrderData(data);
      setStep('confirmed');
      
      // Trigger confetti
      const confetti = (await import('canvas-confetti')).default;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      toast({
        title: "Order found!",
        description: "Your payment was successful. Welcome to the Vibe!"
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="fixed top-4 left-4 z-50">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => window.location.href = '/'} 
          className="bg-card/80 backdrop-blur-sm border-primary/20 hover:bg-card/90"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Site
        </Button>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                {step === 'email' ? 'Payment Confirmation' : 'Welcome to the Vibe! 🔥'}
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground">
              {step === 'email' ? 
                'Enter your email to confirm your purchase' :
                'Your payment was successful! You\'re all set for the Vibe Code Residency.'
              }
            </p>
          </div>

          {step === 'confirmed' ? (
            <div className="text-center space-y-8">
              <div className="relative">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Order Confirmed</CardTitle>
                  <CardDescription>
                    Your Vibe Code Residency ticket is secured
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Order ID:</span>
                      <p className="font-mono">{orderData?.id.slice(0, 8)}...</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Amount:</span>
                      <p className="font-semibold">${(orderData?.amount / 100).toFixed(2)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Email:</span>
                      <p>{orderData?.email}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Date:</span>
                      <p>{new Date(orderData?.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">
                  You're officially locked in! 
                </h2>
                <p className="text-muted-foreground">
                  Get ready for an incredible month of coding, community, and connection. 
                  We'll be in touch with more details about your Vibe Code Residency experience.
                </p>
                
                <Button 
                  size="lg" 
                  onClick={() => window.location.href = '/'} 
                  className="text-lg px-8 py-3 h-auto"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Confirm Your Purchase</CardTitle>
                <CardDescription>
                  Enter the email address you used for checkout
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleEmailSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="your@email.com" 
                              type="email"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={isLoading}
                    >
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Confirm Purchase
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Success;