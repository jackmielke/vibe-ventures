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
  const [contributionTier, setContributionTier] = useState<"standard" | "supporter" | "champion">("standard");
  const [weeklyQuantity, setWeeklyQuantity] = useState(1);

  const getFullMonthPrice = () => {
    switch (contributionTier) {
      case "standard": return 111;
      case "supporter": return 222;
      case "champion": return 450;
    }
  };

  const calculatePrice = () => {
    return passType === "full" ? getFullMonthPrice() : 33 * weeklyQuantity;
  };

  const handleCheckout = () => {
    let stripeLink = '';
    
    if (passType === 'full') {
      // Full month passes based on tier
      switch (contributionTier) {
        case "standard":
          stripeLink = 'https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01';
          break;
        case "supporter":
          stripeLink = 'https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01?quantity=2';
          break;
        case "champion":
          stripeLink = 'https://buy.stripe.com/00weVd3vNg6W8DgfxTfIs01?quantity=4';
          break;
      }
    } else {
      // Weekly pass
      stripeLink = 'https://buy.stripe.com/9B65kD9UbbQG9HkclHfIs04';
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
      "Full access to the cozy shared house (just 5 minutes from the main Edge City venues)",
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
                Support Vibe Code Residency
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Join us for an incredible month of building timeless and awesome projects together in Edge City
            </p>
            <div className="max-w-3xl mx-auto bg-muted/30 rounded-lg p-6 border border-primary/20">
              <p className="text-sm text-muted-foreground leading-relaxed">
                We've intentionally kept our rates low for accessibility. Any additional contribution directly supports the vibes and helps us create an even better experience for everyone. We deeply appreciate whatever feels fair to you—your support means everything to us. 💜
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Product Details */}
            <Card className="h-fit overflow-hidden">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {passType === "full" ? "Full Month Experience" : "Weekly Experience"}
                </CardTitle>
                <CardDescription>
                  {passType === "full" ? "A complete month of building and vibing together" : "Flexible weekly access to our community"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">${calculatePrice()}</span>
                  <span className="text-sm text-muted-foreground">
                    Suggested contribution
                  </span>
                </div>

                {/* Image Gallery */}
                <div className="w-full">
                  <SimpleGallery images={houseImages} autoplay={true} interval={4000} />
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground text-lg">Our Vibe Code Residency offers:</h4>
                  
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
                    <strong>Note:</strong> Your contribution supports the Vibe Code Residency activities and community. 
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
                  Choose Your Contribution
                </CardTitle>
                <CardDescription>
                  Select what feels right for you—every contribution helps
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Pass Type Selection */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Duration</Label>
                    <RadioGroup value={passType} onValueChange={(value) => setPassType(value as "full" | "weekly")}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="full" id="full" />
                        <Label htmlFor="full" className="cursor-pointer flex-1">
                          <div className="flex justify-between items-center">
                            <span>Full Month</span>
                            <span className="text-sm text-muted-foreground">See tiers below</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekly" id="weekly" />
                        <Label htmlFor="weekly" className="cursor-pointer flex-1">
                          <div className="flex justify-between items-center">
                            <span>Weekly (7 days)</span>
                            <span className="text-sm text-muted-foreground">$33 / week</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Contribution Tier (only for full month) */}
                  {passType === "full" && (
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Contribution Level</Label>
                      <RadioGroup value={contributionTier} onValueChange={(value) => setContributionTier(value as "standard" | "supporter" | "champion")}>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                          <RadioGroupItem value="standard" id="standard" />
                          <Label htmlFor="standard" className="cursor-pointer flex-1">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-medium">Standard</div>
                                <div className="text-xs text-muted-foreground">Recommended base contribution</div>
                              </div>
                              <span className="text-lg font-semibold text-primary">$111</span>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                          <RadioGroupItem value="supporter" id="supporter" />
                          <Label htmlFor="supporter" className="cursor-pointer flex-1">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-medium">Supporter</div>
                                <div className="text-xs text-muted-foreground">Extra support for the community</div>
                              </div>
                              <span className="text-lg font-semibold text-primary">$222</span>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                          <RadioGroupItem value="champion" id="champion" />
                          <Label htmlFor="champion" className="cursor-pointer flex-1">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-medium">Champion</div>
                                <div className="text-xs text-muted-foreground">Maximum impact contribution</div>
                              </div>
                              <span className="text-lg font-semibold text-primary">$450</span>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  )}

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

                  {/* Price Summary */}
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        {passType === "full" 
                          ? `Full Month - ${contributionTier.charAt(0).toUpperCase() + contributionTier.slice(1)}` 
                          : `${weeklyQuantity} week${weeklyQuantity > 1 ? 's' : ''}`}
                      </span>
                      <span className="text-sm font-medium">
                        ${calculatePrice()}
                      </span>
                    </div>
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-semibold">Your Contribution</span>
                      <span className="text-2xl font-bold text-primary">${calculatePrice()}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleCheckout}
                    className="w-full h-12 text-lg" 
                    size="lg"
                  >
                    Support Vibe Code Residency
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