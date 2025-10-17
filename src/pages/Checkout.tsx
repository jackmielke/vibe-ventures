import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CreditCard, Check } from "lucide-react";
import { SimpleGallery } from "@/components/ui/simple-gallery";
import houseFront from "@/assets/house-front.jpg";
import houseBackyard from "@/assets/house-backyard.jpeg";

const Checkout = () => {
  const handleCheckout = () => {
    // Direct redirect to Stripe checkout
    window.location.href = "https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01";
  };

  const houseImages = [houseFront, houseBackyard];

  const features = {
    dailyRhythm: [
      "A daily co-working ritual (vibes + code)",
      "Full access to the cozy shared house (just 7 minutes from the main Edge City venues)",
      "Shared eating space and light snacks (meals are organized communally but not paid for in-full by Vibe residency)",
      "Morning wellness options—yoga, meditation, and flow"
    ],
    community: [
      "Fireside chats, guest speakers, and vibe coding with kids",
      "Weekly highlights like the Week 3 Village Buildathon",
      "Opportunities to host your own workshops in our space",
      "Crypto-powered vibes with VibeCoin fueling the fun"
    ],
    connection: [
      "Friendships that last far beyond the month",
      "Directors who'll make sure you're plugged into the best people, projects, and happenings across Edge City"
    ]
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
            <Card className="h-fit overflow-hidden">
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

                {/* Image Gallery */}
                <div className="w-full">
                  <SimpleGallery images={houseImages} autoplay={true} interval={4000} />
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground text-lg">Your Vibe Code Residency ticket includes:</h4>
                  
                  {/* Daily rhythm & space */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-primary text-sm">Daily rhythm & space</h5>
                    <ul className="space-y-2">
                      {features.dailyRhythm.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Community & events */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-primary text-sm">Community & events</h5>
                    <ul className="space-y-2">
                      {features.community.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Connection & exploration */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-primary text-sm">Connection & exploration</h5>
                    <ul className="space-y-2">
                      {features.connection.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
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