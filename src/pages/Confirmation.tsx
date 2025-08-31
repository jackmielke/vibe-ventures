import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address")
});

const confirmationSchema = z.object({
  acceptInvitation: z.boolean().refine(val => val === true, {
    message: "You must accept the invitation to proceed"
  }),
  edgeCityTicket: z.boolean().refine(val => val === true, {
    message: "You must confirm your Edge City ticket purchase"
  }),
  housingOption: z.string().min(1, "Please select a housing option"),
  hotelRoom: z.string().optional(),
  paymentMethod: z.string().min(1, "Please select a payment method"),
  otherPaymentMethod: z.string().optional(),
  foodPreferences: z.string().optional(),
  mediaRelease: z.boolean().refine(val => val === true, {
    message: "You must agree to the media release"
  }),
  cancellationPolicy: z.boolean().refine(val => val === true, {
    message: "You must acknowledge the cancellation policy"
  })
});

const Confirmation = () => {
  const [step, setStep] = useState<'email' | 'confirmation' | 'success'>('email');
  const [applicantData, setApplicantData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHousing, setSelectedHousing] = useState<string>("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" }
  });

  const confirmationForm = useForm<z.infer<typeof confirmationSchema>>({
    resolver: zodResolver(confirmationSchema),
    defaultValues: {
      acceptInvitation: false,
      edgeCityTicket: false,
      housingOption: "",
      hotelRoom: "",
      paymentMethod: "",
      foodPreferences: "",
      mediaRelease: false,
      cancellationPolicy: false
    }
  });

  const handleEmailSubmit = async (values: z.infer<typeof emailSchema>) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('email', values.email.toLowerCase())
        .maybeSingle();

      if (error) {
        toast({
          title: "Error",
          description: "There was an error looking up your application. Please try again.",
          variant: "destructive"
        });
        return;
      }

      if (!data) {
        toast({
          title: "Application not found",
          description: "We couldn't find an application with that email address. Please check your email or apply first.",
          variant: "destructive"
        });
        return;
      }

      setApplicantData(data);
      
      // Pre-populate form with existing data if any
      if (data.housing_option) {
        confirmationForm.setValue('housingOption', data.housing_option);
        setSelectedHousing(data.housing_option);
      }
      if (data.hotel_room) confirmationForm.setValue('hotelRoom', data.hotel_room);
      if (data.payment_method) confirmationForm.setValue('paymentMethod', data.payment_method);
      if (data.food_preferences) confirmationForm.setValue('foodPreferences', data.food_preferences);
      if (data.accept_invitation) confirmationForm.setValue('acceptInvitation', data.accept_invitation);
      if (data.edge_city_ticket) confirmationForm.setValue('edgeCityTicket', data.edge_city_ticket);
      if (data.media_release) confirmationForm.setValue('mediaRelease', data.media_release);
      if (data.cancellation_policy) confirmationForm.setValue('cancellationPolicy', data.cancellation_policy);

      setStep('confirmation');
      toast({
        title: "Application found!",
        description: `Welcome back, ${data.full_name}! Please complete your confirmation.`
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

  const handleConfirmationSubmit = async (values: z.infer<typeof confirmationSchema>) => {
    setIsLoading(true);
    console.log('Submitting confirmation with values:', values);
    console.log('Applicant data:', applicantData);
    
    try {
      const updateData = {
        accept_invitation: values.acceptInvitation,
        edge_city_ticket: values.edgeCityTicket,
        housing_option: values.housingOption,
        hotel_room: values.hotelRoom || null,
        payment_method: values.paymentMethod,
        food_preferences: values.foodPreferences || null,
        media_release: values.mediaRelease,
        cancellation_policy: values.cancellationPolicy,
        confirmation_status: 'confirmed',
        confirmed_at: new Date().toISOString()
      };
      
      console.log('Update data being sent:', updateData);
      console.log('Updating application ID:', applicantData.id);

      const { data, error } = await supabase
        .from('applications')
        .update(updateData)
        .eq('id', applicantData.id)
        .select();

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        toast({
          title: "Error",
          description: `There was an error saving your confirmation: ${error.message}`,
          variant: "destructive"
        });
        return;
      }

      console.log('Confirmation submitted successfully!');
      
      // Trigger confetti
      const confetti = (await import('canvas-confetti')).default;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      // Show success state
      setStep('success');
      
    } catch (error) {
      console.error('Unexpected error:', error);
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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                {step === 'email' ? 'Find Your Application' : 'You\'re In! 🔥'}
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {step === 'email' ? 
                'Enter your email to find your application and confirm your spot' :
                `${applicantData?.full_name}, you made it into the Vibe Code Residency! Let's lock in the details and make this epic.`
              }
            </p>
          </div>

           {step === 'success' ? (
            <div className="text-center space-y-8 max-w-lg mx-auto">
              <div className="relative">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mb-6">
                  <span className="text-4xl">🔥</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  Welcome to the Vibe! 
                </h2>
                <p className="text-lg text-muted-foreground">
                  {applicantData?.full_name}, you're officially locked in. Get ready for something incredible.
                </p>
                
                <Button 
                  size="lg" 
                  onClick={() => window.location.href = '/'} 
                  className="text-lg px-8 py-3 h-auto animate-fade-in"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          ) : step === 'email' ? (
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle>Find Your Application</CardTitle>
                <CardDescription>
                  Enter the email address you used when applying
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...emailForm}>
                  <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-4">
                    <FormField
                      control={emailForm.control}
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
                      Find My Application
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          ) : (
            <Form {...confirmationForm}>
              <form onSubmit={confirmationForm.handleSubmit(handleConfirmationSubmit)} className="space-y-8">
                {/* Show applicant info */}
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{applicantData.full_name}</h3>
                        <p className="text-muted-foreground">{applicantData.email}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setStep('email')}
                        type="button"
                      >
                        Change Email
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Invitation Acceptance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 1: Accept Your Invitation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField 
                      control={confirmationForm.control} 
                      name="acceptInvitation" 
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I accept my invitation to the Vibe Code Residency
                            </FormLabel>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Edge City Ticket */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 2: Edge City Ticket</CardTitle>
                    <CardDescription>
                      Required for all Edge City residents: $1,300 (price increases $100 every Sunday)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <FormField 
                      control={confirmationForm.control} 
                      name="edgeCityTicket" 
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I confirm my Edge City ticket purchase
                            </FormLabel>
                            <FormDescription>
                              Special LATAM pricing available directly through Edge City
                            </FormDescription>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Housing Options */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 3: Housing Selection</CardTitle>
                    <CardDescription>
                      Housing is reserved for those staying the full month
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField 
                      control={confirmationForm.control} 
                      name="housingOption" 
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormControl>
                            <RadioGroup 
                              onValueChange={(value) => {
                                field.onChange(value);
                                setSelectedHousing(value);
                              }} 
                              value={field.value} 
                              className="space-y-4"
                            >
                              <div className="border border-border rounded-lg p-4 space-y-2">
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="residency-house" id="residency-house" />
                                  <Label htmlFor="residency-house" className="font-semibold">
                                    Residency House (shared room): $950 total
                                  </Label>
                                </div>
                                <p className="text-sm text-amber-600 font-medium">
                                  ⚠️ Only 4 spots remain in the house — let us know if you'd like to be considered as we curate final placements.
                                </p>
                              </div>
                              
                              <div className="border border-border rounded-lg p-4 space-y-2">
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="official-hotel" id="official-hotel" />
                                  <Label htmlFor="official-hotel" className="font-semibold">
                                    Official Edge City Hotel
                                  </Label>
                                </div>
                                <div className="ml-6 space-y-1 text-sm text-muted-foreground">
                                  <p>• Single: $50/night ($1,500/month)</p>
                                  <p>• Double: $90/night ($2,700/month)</p>
                                  <p>• Triple: $140/night ($4,200/month)</p>
                                  <p>• Cabin: $180/night ($5,400/month)</p>
                                </div>
                              </div>
                              
                              <div className="border border-border rounded-lg p-4 space-y-2">
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="other" id="other" />
                                  <Label htmlFor="other" className="font-semibold">
                                    Other (Airbnb, separate space)
                                  </Label>
                                </div>
                                <p className="ml-6 text-sm text-muted-foreground">
                                  Independent accommodation outside of residency house and official hotel
                                </p>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {selectedHousing === "official-hotel" && (
                      <FormField 
                        control={confirmationForm.control} 
                        name="hotelRoom" 
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Select Hotel Room Type</FormLabel>
                            <FormControl>
                              <RadioGroup onValueChange={field.onChange} value={field.value}>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="single" id="single" />
                                  <Label htmlFor="single">Single ($1,500/month)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="double" id="double" />
                                  <Label htmlFor="double">Double ($2,700/month)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="triple" id="triple" />
                                  <Label htmlFor="triple">Triple ($4,200/month)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="cabin" id="cabin" />
                                  <Label htmlFor="cabin">Cabin ($5,400/month)</Label>
                                </div>
                              </RadioGroup>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    )}
                  </CardContent>
                </Card>

                {/* Residency Access Fee */}
                <Card>
                  <CardHeader>
                    <CardTitle>Residency Access — $900</CardTitle>
                    <CardDescription>This includes:</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <p>✨ All programming, workshops, and curated inner-residency events</p>
                      <p>✨ Surprise moments + community experiences designed by the Vibe Code team</p>
                      <p>✨ Healthy community lunches during the week</p>
                    </div>
                    <div className="mt-4 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-primary/90 font-medium">
                        👉 We're currently pausing scholarships and will share updates if this changes. If you have aligned sponsors in mind or want to share how this impacts you, we're open to chat.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 4: Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField 
                      control={confirmationForm.control} 
                      name="paymentMethod" 
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Choose your preferred payment method</FormLabel>
                          <FormControl>
                            <RadioGroup 
                              onValueChange={(value) => {
                                field.onChange(value);
                                setSelectedPaymentMethod(value);
                              }} 
                              value={field.value} 
                              className="space-y-2"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="wire" id="wire" />
                                <Label htmlFor="wire">Wire Transfer</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="paypal" id="paypal" />
                                <Label htmlFor="paypal">PayPal (@jackmielke)</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="venmo" id="venmo" />
                                <Label htmlFor="venmo">Venmo (@Jack-Mielke)</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="other" id="payment-other" />
                                <Label htmlFor="payment-other">Other (specify below)</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {selectedPaymentMethod === "other" && (
                      <FormField 
                        control={confirmationForm.control} 
                        name="otherPaymentMethod" 
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Specify Payment Method</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g., Zelle, Cash App, Crypto..." 
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Please specify your preferred payment method
                            </FormDescription>
                          </FormItem>
                        )}
                      />
                    )}
                  </CardContent>
                </Card>

                {/* Food Preferences */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 5: Food Preferences & Allergies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField 
                      control={confirmationForm.control} 
                      name="foodPreferences" 
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Food preferences, dietary restrictions, or allergies</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Let us know about any dietary needs, allergies, or preferences..." 
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            This helps us plan community meals and ensure everyone's dietary needs are met
                          </FormDescription>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Legal Agreements */}
                <Card>
                  <CardHeader>
                    <CardTitle>Step 6: Legal Agreements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField 
                      control={confirmationForm.control} 
                      name="mediaRelease" 
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I agree to the Media Release
                            </FormLabel>
                            <FormDescription>
                              Photos/videos will be captured to share the story of this residency
                            </FormDescription>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField 
                      control={confirmationForm.control} 
                      name="cancellationPolicy" 
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I acknowledge the Cancellation Policy
                            </FormLabel>
                             <FormDescription>
                               Contributions are non-refundable, but your residency spot is transferable 
                               to someone else if they are accepted into the residency by our team.
                             </FormDescription>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* What Happens Next */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-primary">Once your form + contribution are confirmed:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p>🌐 You'll be added to the private Telegram group</p>
                      <p>💫 We'll start working on your resident bio</p>
                      <p>🔥 You'll gain early access to pre-residency calls + co-creation</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Submit Button */}
                <div className="flex justify-center pt-6">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="text-lg px-12 py-4 h-auto"
                    disabled={isLoading}
                  >
                    {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    Confirm My Spot ✨
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </div>
      </div>
    </div>
  );
};
export default Confirmation;