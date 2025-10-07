import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Copy, CreditCard, Building2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Payment = () => {
  const { toast } = useToast();
  const [copiedACH, setCopiedACH] = useState(false);

  const achDetails = `Beneficiary: Jack Mielke
Account: 219601827653
ACH routing number: 101019644
Wire routing number: 101019644
Bank name: Lead Bank
Bank address: 1801 Main Street, Kansas City, MO, 64108, United States
Memo: Your Full Name – Ticket or Weekly Pass`;

  const copyACHDetails = () => {
    navigator.clipboard.writeText(achDetails);
    setCopiedACH(true);
    toast({
      title: "Copied!",
      description: "ACH details copied to clipboard",
    });
    setTimeout(() => setCopiedACH(false), 2000);
  };

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToACH = () => {
    document.getElementById('ach-instructions')?.scrollIntoView({ behavior: 'smooth' });
  };

  const included = [
    {
      title: "Daily rhythm & space",
      items: [
        "A daily co-working ritual (vibes + code)",
        "Full access to the cozy shared house (7 min from main Edge City venues)",
        "Shared eating space and light snacks (meals are organized communally)",
        "Morning wellness sessions — yoga, meditation, and flow"
      ]
    },
    {
      title: "Community & events",
      items: [
        "Fireside chats, guest speakers, vibe coding with kids",
        "Weekly highlights like the Week 3 Village Buildathon",
        "Opportunities to host your own workshops",
        "Crypto-powered vibes with VibeCoin fueling the fun"
      ]
    },
    {
      title: "Connection & exploration",
      items: [
        "Friendships that last far beyond the month",
        "Directors making sure you're plugged into the best people, projects, and happenings across Edge City"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent"
        >
          Vibe Code Residency 2025
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          A month of co-creation, daily flow, and community in Edge City.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Button size="lg" variant="secondary" onClick={scrollToACH} className="gap-2">
            <Building2 className="w-5 h-5" />
            Pay by ACH
          </Button>
          <Button size="lg" onClick={scrollToPricing} className="gap-2">
            <CreditCard className="w-5 h-5" />
            Pay with Stripe
          </Button>
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">💸 Pricing</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Residency Ticket */}
          <Card className="p-8 bg-card/30 backdrop-blur-xl border-primary/30 shadow-elegant">
            <h3 className="text-2xl font-bold mb-6">Residency Ticket</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pay by ACH</span>
                <span className="text-3xl font-bold text-accent">$450</span>
              </div>
              <p className="text-sm text-muted-foreground">(no fees)</p>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pay with Stripe</span>
                <span className="text-3xl font-bold">$460</span>
              </div>
              <p className="text-sm text-muted-foreground">(includes processing fee)</p>
            </div>
            <div className="space-y-3">
              <Button className="w-full" variant="secondary" size="lg" onClick={scrollToACH}>
                Pay $450 by ACH
              </Button>
              <Button className="w-full" size="lg">Pay $460 with Stripe</Button>
            </div>
          </Card>

          {/* Weekly Pass */}
          <Card className="p-8 bg-card/30 backdrop-blur-xl border-primary/30 shadow-elegant">
            <h3 className="text-2xl font-bold mb-6">Weekly Pass</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pay by ACH</span>
                <span className="text-3xl font-bold text-accent">$140</span>
              </div>
              <p className="text-sm text-muted-foreground">(no fees)</p>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pay with Stripe</span>
                <span className="text-3xl font-bold">$143</span>
              </div>
              <p className="text-sm text-muted-foreground">(includes $3 processing fee)</p>
            </div>
            <div className="space-y-3">
              <Button className="w-full" variant="secondary" size="lg" onClick={scrollToACH}>
                Pay $140 by ACH
              </Button>
              <Button className="w-full" size="lg">Pay $143 with Stripe</Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6 p-4 bg-muted/30 backdrop-blur-sm rounded-lg border border-border/50">
              📝 Weekly pass covers shared meals, morning wellness, events, and communal rhythm — not housing.
            </p>
          </Card>
        </div>
      </section>

      {/* What's Included */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">🌿 What Your Ticket Includes</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {included.map((section, idx) => (
            <Card key={idx} className="p-6 bg-card/20 backdrop-blur-xl border-primary/30 shadow-elegant">
              <h3 className="text-xl font-bold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex gap-2 items-start">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* ACH Payment Instructions */}
      <section id="ach-instructions" className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6">🏦 ACH Payment Instructions (Preferred)</h2>
          
          <Card className="p-8 bg-card/20 backdrop-blur-xl border-accent/30 shadow-elegant">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Why ACH?</h3>
              <p className="text-muted-foreground">
                No processing fees — all funds go directly to support the residency.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-bold mb-3">Steps:</h4>
                <ol className="space-y-4 list-decimal list-inside text-muted-foreground">
                  <li className="pl-2">
                    Send your transfer using the details below:
                    <Card className="mt-3 p-4 bg-muted/30 backdrop-blur-sm border border-border/50 font-mono text-sm">
                      <div className="space-y-1">
                        <div><span className="font-bold">Beneficiary:</span> Jack Mielke</div>
                        <div><span className="font-bold">Account:</span> 219601827653</div>
                        <div><span className="font-bold">ACH routing number:</span> 101019644</div>
                        <div><span className="font-bold">Wire routing number:</span> 101019644</div>
                        <div><span className="font-bold">Bank name:</span> Lead Bank</div>
                        <div><span className="font-bold">Bank address:</span> 1801 Main Street, Kansas City, MO, 64108, United States</div>
                        <div><span className="font-bold">Memo:</span> Your Full Name – Ticket or Weekly Pass</div>
                      </div>
                    </Card>
                  </li>
                  <li className="pl-2">
                    Email your transfer confirmation to{" "}
                    <a href="mailto:vibecoderesidency@gmail.com" className="text-primary hover:underline">
                      vibecoderesidency@gmail.com
                    </a>
                  </li>
                  <li className="pl-2">
                    You'll receive a receipt and onboarding confirmation within <strong>1–3 business days</strong>.
                  </li>
                </ol>
              </div>

              <Button 
                className="w-full" 
                size="lg" 
                variant="outline" 
                onClick={copyACHDetails}
              >
                {copiedACH ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy ACH Details
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Stripe Payment Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">💳 Stripe Payment (Convenience Option)</h2>
          <p className="text-muted-foreground mb-8">
            If you prefer to pay by card or instantly via bank:
          </p>
          
          <div className="space-y-4 mb-8">
            <Card className="p-6 bg-card/20 backdrop-blur-xl border-primary/30 shadow-elegant">
              <div className="flex justify-between items-center">
                <span className="text-lg">Residency Ticket:</span>
                <span className="text-2xl font-bold">$460</span>
              </div>
            </Card>
            <Card className="p-6 bg-card/20 backdrop-blur-xl border-primary/30 shadow-elegant">
              <div className="flex justify-between items-center">
                <span className="text-lg">Weekly Pass:</span>
                <span className="text-2xl font-bold">$143</span>
              </div>
            </Card>
            <p className="text-sm text-muted-foreground">
              Stripe fees are included in these amounts.
            </p>
          </div>

          <Button size="lg" className="gap-2">
            <CreditCard className="w-5 h-5" />
            Pay with Stripe
          </Button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">✨ Ready to join us?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Choose your payment method below to secure your spot.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={scrollToACH} className="gap-2">
              <Building2 className="w-5 h-5" />
              Pay by ACH
            </Button>
            <Button size="lg" onClick={scrollToPricing} className="gap-2">
              <CreditCard className="w-5 h-5" />
              Pay with Stripe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-border">
        <div className="text-center space-y-2 text-sm text-muted-foreground">
          <p>Operated under Edge City 501(c)(3)</p>
          <p>
            Questions?{" "}
            <a href="mailto:vibecoderesidency@gmail.com" className="text-primary hover:underline">
              vibecoderesidency@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Payment;
