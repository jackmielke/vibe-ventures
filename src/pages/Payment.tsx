import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Copy, CreditCard, Building2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

type Step = 'ticket' | 'method' | 'details';
type TicketType = 'residency' | 'weekly' | null;
type PaymentMethod = 'ach' | 'stripe' | null;

const Payment = () => {
  const { toast } = useToast();
  const [copiedACH, setCopiedACH] = useState(false);
  const [step, setStep] = useState<Step>('ticket');
  const [ticketType, setTicketType] = useState<TicketType>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);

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

  const getPrice = () => {
    if (!ticketType || !paymentMethod) return 0;
    if (ticketType === 'residency') {
      return paymentMethod === 'ach' ? 450 : 460;
    }
    return paymentMethod === 'ach' ? 140 : 143;
  };

  const selectTicket = (type: TicketType) => {
    setTicketType(type);
    setStep('method');
  };

  const selectPaymentMethod = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setStep('details');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'ticket' ? 'bg-secondary text-secondary-foreground' : 'bg-secondary/20 text-foreground'}`}>
                {step !== 'ticket' ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <span className="text-sm font-medium hidden sm:inline">Choose Ticket</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'method' ? 'bg-secondary text-secondary-foreground' : step === 'details' ? 'bg-secondary/20 text-foreground' : 'bg-muted text-muted-foreground'}`}>
                {step === 'details' ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <span className="text-sm font-medium hidden sm:inline">Payment Method</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'details' ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'}`}>
                3
              </div>
              <span className="text-sm font-medium hidden sm:inline">Payment Details</span>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8 bg-card shadow-lg">
            {/* Step 1: Choose Ticket */}
            {step === 'ticket' && (
              <div>
                <h2 className="text-3xl font-bold mb-2 text-center">Choose Your Pass</h2>
                <p className="text-muted-foreground text-center mb-8">
                  Join us for Vibe Code Residency 2025
                </p>
                
                <div className="space-y-4">
                  <button
                    onClick={() => selectTicket('residency')}
                    className="w-full p-6 border-2 border-border hover:border-secondary rounded-lg text-left transition-all hover:shadow-md"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold mb-1">Full Residency Ticket</h3>
                        <p className="text-sm text-muted-foreground">Complete month-long experience</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground line-through">$460</div>
                        <div className="text-2xl font-bold text-secondary">$450</div>
                      </div>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 mt-4">
                      <li>✓ Daily co-working ritual</li>
                      <li>✓ Full house access</li>
                      <li>✓ Morning wellness sessions</li>
                      <li>✓ All community events</li>
                    </ul>
                  </button>

                  <button
                    onClick={() => selectTicket('weekly')}
                    className="w-full p-6 border-2 border-border hover:border-secondary rounded-lg text-left transition-all hover:shadow-md"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold mb-1">Weekly Pass</h3>
                        <p className="text-sm text-muted-foreground">One week of full access</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground line-through">$143</div>
                        <div className="text-2xl font-bold text-secondary">$140</div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4 p-3 bg-muted/50 rounded">
                      📝 Includes shared meals, wellness, events, and communal rhythm — not housing
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Choose Payment Method */}
            {step === 'method' && (
              <div>
                <h2 className="text-3xl font-bold mb-2 text-center">Payment Method</h2>
                <p className="text-muted-foreground text-center mb-8">
                  {ticketType === 'residency' ? 'Full Residency Ticket' : 'Weekly Pass'}
                </p>

                <div className="space-y-4">
                  <button
                    onClick={() => selectPaymentMethod('ach')}
                    className="w-full p-6 border-2 border-secondary bg-secondary/5 rounded-lg text-left hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                        <Building2 className="w-6 h-6 text-secondary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold mb-1">ACH Bank Transfer</h3>
                            <p className="text-sm text-muted-foreground">Direct bank transfer (Recommended)</p>
                          </div>
                          <div className="text-2xl font-bold text-secondary">
                            ${ticketType === 'residency' ? '450' : '140'}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-secondary font-medium">
                          <Check className="w-4 h-4" />
                          <span>No processing fees</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => selectPaymentMethod('stripe')}
                    className="w-full p-6 border-2 border-border hover:border-secondary rounded-lg text-left hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold mb-1">Card Payment</h3>
                            <p className="text-sm text-muted-foreground">Instant payment via Stripe</p>
                          </div>
                          <div className="text-2xl font-bold">
                            ${ticketType === 'residency' ? '460' : '143'}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">Includes processing fee</p>
                      </div>
                    </div>
                  </button>
                </div>

                <Button
                  variant="ghost"
                  className="w-full mt-6"
                  onClick={() => setStep('ticket')}
                >
                  ← Back to ticket selection
                </Button>
              </div>
            )}

            {/* Step 3: Payment Details */}
            {step === 'details' && (
              <div>
                {paymentMethod === 'ach' ? (
                  <div>
                    <h2 className="text-3xl font-bold mb-2 text-center">ACH Transfer Details</h2>
                    <p className="text-muted-foreground text-center mb-8">
                      Total: ${getPrice()}
                    </p>

                    <div className="space-y-6">
                      <div className="p-6 bg-secondary/10 rounded-lg border border-secondary/20">
                        <h3 className="font-bold mb-4 text-lg">Transfer to:</h3>
                        <div className="space-y-3 font-mono text-sm">
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Beneficiary</div>
                            <div className="font-semibold">Jack Mielke</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Account Number</div>
                            <div className="font-semibold">219601827653</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">ACH Routing Number</div>
                            <div className="font-semibold">101019644</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Wire Routing Number</div>
                            <div className="font-semibold">101019644</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Bank Name</div>
                            <div className="font-semibold">Lead Bank</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Bank Address</div>
                            <div className="font-semibold">1801 Main Street, Kansas City, MO, 64108, United States</div>
                          </div>
                          <div className="pt-3 border-t">
                            <div className="text-muted-foreground text-xs mb-1">Memo (Required)</div>
                            <div className="font-semibold">Your Full Name – {ticketType === 'residency' ? 'Residency Ticket' : 'Weekly Pass'}</div>
                          </div>
                        </div>
                      </div>

                      <Button 
                        className="w-full" 
                        size="lg"
                        variant="secondary"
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
                            Copy All Details
                          </>
                        )}
                      </Button>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2 text-sm">Next Steps:</h4>
                        <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                          <li>Complete your bank transfer using the details above</li>
                          <li>Email confirmation to <a href="mailto:vibecoderesidency@gmail.com" className="text-secondary hover:underline">vibecoderesidency@gmail.com</a></li>
                          <li>You'll receive confirmation within 1-3 business days</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-3xl font-bold mb-2 text-center">Complete Payment</h2>
                    <p className="text-muted-foreground text-center mb-8">
                      Total: ${getPrice()}
                    </p>

                    <div className="space-y-6">
                      <div className="p-6 bg-muted/50 rounded-lg">
                        <h3 className="font-semibold mb-4">Order Summary</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{ticketType === 'residency' ? 'Residency Ticket' : 'Weekly Pass'}</span>
                            <span className="font-semibold">${ticketType === 'residency' ? '450' : '140'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Processing Fee</span>
                            <span className="font-semibold">${ticketType === 'residency' ? '10' : '3'}</span>
                          </div>
                          <div className="pt-2 border-t flex justify-between">
                            <span className="font-bold">Total</span>
                            <span className="font-bold text-lg">${getPrice()}</span>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full" size="lg">
                        <CreditCard className="w-5 h-5 mr-2" />
                        Pay ${getPrice()} with Stripe
                      </Button>

                      <p className="text-xs text-center text-muted-foreground">
                        Secure payment powered by Stripe
                      </p>
                    </div>
                  </div>
                )}

                <Button
                  variant="ghost"
                  className="w-full mt-6"
                  onClick={() => setStep('method')}
                >
                  ← Back to payment method
                </Button>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-8 space-y-2 text-sm text-muted-foreground">
          <p>Operated under Edge City 501(c)(3)</p>
          <p>
            Questions?{" "}
            <a href="mailto:vibecoderesidency@gmail.com" className="text-secondary hover:underline">
              vibecoderesidency@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
