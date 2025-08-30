import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@/components/ui/use-toast";

const formSchema = z.object({
  acceptInvitation: z.boolean().refine((val) => val === true, {
    message: "You must accept the invitation to proceed",
  }),
  edgeCityTicket: z.boolean().refine((val) => val === true, {
    message: "You must confirm your Edge City ticket purchase",
  }),
  housingOption: z.string().min(1, "Please select a housing option"),
  hotelRoom: z.string().optional(),
  paymentMethod: z.string().min(1, "Please select a payment method"),
  paymentDetails: z.string().min(1, "Payment details are required"),
  foodPreferences: z.string().optional(),
  mediaRelease: z.boolean().refine((val) => val === true, {
    message: "You must agree to the media release",
  }),
  cancellationPolicy: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge the cancellation policy",
  }),
});

const Confirmation = () => {
  const [selectedHousing, setSelectedHousing] = useState<string>("");
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      acceptInvitation: false,
      edgeCityTicket: false,
      housingOption: "",
      hotelRoom: "",
      paymentMethod: "",
      paymentDetails: "",
      foodPreferences: "",
      mediaRelease: false,
      cancellationPolicy: false,
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    toast({
      title: "Form submitted successfully!",
      description: "We'll process your confirmation and get back to you soon.",
    });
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
                Confirm Your Spot ✨
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete this form to secure your place in the Vibe Code Residency
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Invitation Acceptance */}
              <Card>
                <CardHeader>
                  <CardTitle>Step 1: Accept Your Invitation</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="acceptInvitation"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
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
                    control={form.control}
                    name="edgeCityTicket"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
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
                    control={form.control}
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
                                ⚠️ Only 4 spots remain — confirmed on first-come basis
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
                      control={form.control}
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
                      💡 <strong>Pricing not working for you?</strong> Please reach out — we're open to creative solutions! 
                      While sponsorships for scholarships haven't come through this round, we believe this residency is 
                      an investment in yourself, your work, and the community you'll co-create. Let's find a way to make it work.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Step 4: Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Choose your preferred payment method</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-2"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="wire" id="wire" />
                              <Label htmlFor="wire">Wire Transfer</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="paypal" id="paypal" />
                              <Label htmlFor="paypal">PayPal</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="venmo" id="venmo" />
                              <Label htmlFor="venmo">Venmo (@Jack-Mielke)</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="other" id="other" />
                              <Label htmlFor="other">Other (specify below)</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="paymentDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Payment Details</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Please provide your payment details (account info, email, etc.)"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Food Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle>Step 5: Food Preferences & Allergies</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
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
                    control={form.control}
                    name="mediaRelease"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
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
                    control={form.control}
                    name="cancellationPolicy"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I acknowledge the Cancellation Policy
                          </FormLabel>
                          <FormDescription>
                            Contributions are non-refundable, but your residency spot is transferable 
                            if you find someone to take your place.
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
                    <p>💫 We'll start working on your resident bio for the website</p>
                    <p>🔥 You'll gain early access to pre-residency calls + co-creation</p>
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <Button type="submit" size="lg" className="text-lg px-12 py-4 h-auto">
                  Confirm My Spot ✨
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;