import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CreditCard, Check } from "lucide-react";

const Checkout = () => {
  const handleCheckout = () => {
    // Direct redirect to Stripe checkout
    window.location.href = "https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01";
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

            {/* Simplified Checkout */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Complete Your Purchase
                </CardTitle>
                <CardDescription>
                  Click below to proceed to secure Stripe checkout
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button 
                    onClick={handleCheckout}
                    className="w-full h-12 text-lg" 
                    size="lg"
                  >
                    Buy Now - Secure Checkout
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
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;