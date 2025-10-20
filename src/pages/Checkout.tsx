import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CreditCard, Check } from "lucide-react";
import { SimpleGallery } from "@/components/ui/simple-gallery";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import houseFront from "@/assets/house-front.jpg";
import houseBackyard from "@/assets/house-backyard.jpg";

const Checkout = () => {
  const [passType, setPassType] = useState<"full" | "weekly">("full");
  const [weeklyQuantity, setWeeklyQuantity] = useState(1);
  const [isArgentinaLocal, setIsArgentinaLocal] = useState(false);

  const calculatePrice = () => {
    const basePrice = passType === "full" ? 111 : 33 * weeklyQuantity;
    return isArgentinaLocal ? (passType === "full" ? 55 : 17 * weeklyQuantity) : basePrice;
  };

  const handleCheckout = () => {
    let stripeLink = '';
    
    if (passType === 'full') {
      if (isArgentinaLocal) {
        stripeLink = 'https://buy.stripe.com/3cIbJ11nF2g69HkgBXfIs05';
      } else {
        stripeLink = 'https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01';
      }
    } else { // weekly
      if (isArgentinaLocal) {
        stripeLink = 'https://buy.stripe.com/5kQ4gz7M32g68Dg5XjfIs06';
      } else {
        stripeLink = 'https://buy.stripe.com/9B65kD9UbbQG9HkclHfIs04';
      }
      
      // Add quantity parameter for multiple weeks
      if (weeklyQuantity > 1) {
        stripeLink += `?quantity=${weeklyQuantity}`;
      }
    }
    
    window.location.href = stripeLink;
  };

  const houseImages = [houseFront, houseBackyard];

  const features = {
    dailyRhythm: [
      "A daily co-working ritual (vibes + code)",
      "Full access to the cozy shared house (just 7 minutes from the main Edge City venues)",
      "Shared eating space and light snacks (meals are organized communally but not paid for in-full by Vibe residency)",
      "Morning wellness options - yoga, meditation, and flow"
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
                <CardTitle className="text-2xl">
                  {passType === "full" ? "Full Month Pass" : "Weekly Pass"}
                </CardTitle>
                <CardDescription>
                  Your {passType === "full" ? "complete" : "flexible"} Vibe Code Residency experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">${calculatePrice()}</span>
                  <span className="text-sm text-muted-foreground">
                    {isArgentinaLocal && <span className="text-primary font-semibold mr-2">50% off!</span>}
                    One-time payment
                  </span>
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

            {/* Checkout Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Complete Your Purchase
                </CardTitle>
                <CardDescription>
                  Customize your pass and proceed to checkout
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Pass Type Selection */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Pass Type</Label>
                    <RadioGroup value={passType} onValueChange={(value) => setPassType(value as "full" | "weekly")}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="full" id="full" />
                        <Label htmlFor="full" className="cursor-pointer flex-1">
                          <div className="flex justify-between items-center">
                            <span>Full Month Pass</span>
                            <span className="text-sm text-muted-foreground">${isArgentinaLocal ? "55" : "111"}</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekly" id="weekly" />
                        <Label htmlFor="weekly" className="cursor-pointer flex-1">
                          <div className="flex justify-between items-center">
                            <span>Weekly Pass (7 days)</span>
                            <span className="text-sm text-muted-foreground">${isArgentinaLocal ? "17" : "33"} / week</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Weekly Quantity */}
                  {passType === "weekly" && (
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Number of Weeks</Label>
                      <Select value={weeklyQuantity.toString()} onValueChange={(value) => setWeeklyQuantity(parseInt(value))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select weeks" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 week</SelectItem>
                          <SelectItem value="2">2 weeks</SelectItem>
                          <SelectItem value="3">3 weeks</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Argentina Local Discount */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="argentina-local" className="text-base font-semibold">
                        Argentina Local (50% discount)
                      </Label>
                      <Switch
                        id="argentina-local"
                        checked={isArgentinaLocal}
                        onCheckedChange={setIsArgentinaLocal}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Toggle on if you're a local resident of Argentina
                    </p>
                  </div>

                  {/* Price Summary */}
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        {passType === "full" ? "Full Month Pass" : `${weeklyQuantity} week${weeklyQuantity > 1 ? 's' : ''}`}
                      </span>
                      <span className="text-sm font-medium">
                        ${passType === "full" ? 111 : 33 * weeklyQuantity}
                      </span>
                    </div>
                    {isArgentinaLocal && (
                      <div className="flex justify-between items-center text-primary">
                        <span className="text-sm font-semibold">Argentina Local Discount</span>
                        <span className="text-sm font-semibold">-50%</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold text-primary">${calculatePrice()}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleCheckout}
                    className="w-full h-12 text-lg" 
                    size="lg"
                  >
                    Proceed to Checkout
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