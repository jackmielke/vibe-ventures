import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2, CreditCard, Check } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address")
});

const Checkout = () => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" }
  });

  const handleCheckout = async (values: z.infer<typeof emailSchema>) => {
    setIsLoading(true);
    try {
      console.log("Starting checkout for email:", values.email);

      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { email: values.email }
      });

      if (error) {
        console.error("Checkout error:", error);
        toast({
          title: "Error",
          description: "There was an error processing your request. Please try again.",
          variant: "destructive"
        });
        return;
      }

      if (data?.url) {
        console.log("Redirecting to Stripe checkout:", data.url);
        // Open Stripe checkout in a new tab
        window.open(data.url, '_blank');
      } else {
        throw new Error("No checkout URL received");
      }

    } catch (error) {
      console.error("Unexpected error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    "Daily co-working ritual (daily vibes + code)",
    "Shared space to gather and eat (meals not included)",
    "Fireside chats with industry leaders",
    "Guest speakers and workshops",
    "Vibe coding with kids",
    "Community events and networking",
    "Edge City exploration guidance",
    "Connect with the best people and happenings"
  ];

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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                Get Your Vibe Code Residency Ticket
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join us for an incredible month of coding, community, and connection in Edge City
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Product Details */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-2xl">Standard Ticket</CardTitle>
                <CardDescription>
                  Your complete Vibe Code Residency experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">$450</span>
                  <span className="text-sm text-muted-foreground">One-time payment</span>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">What's included:</h4>
                  <ul className="space-y-2">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> This ticket covers the Vibe Code Residency activities. 
                    Edge City accommodation and meals are separate.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Checkout Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Complete Your Purchase
                </CardTitle>
                <CardDescription>
                  Enter your email to proceed to secure checkout
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleCheckout)} className="space-y-6">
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
                              className="h-12"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-4">
                      <Button 
                        type="submit" 
                        className="w-full h-12 text-lg" 
                        disabled={isLoading}
                        size="lg"
                      >
                        {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                        {isLoading ? "Processing..." : "Buy Now - $450"}
                      </Button>

                      <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                          Secure payment powered by Stripe
                        </p>
                        <p className="text-xs text-muted-foreground">
                          You'll be redirected to complete your payment securely
                        </p>
                      </div>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;