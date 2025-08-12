import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  residencyTier: z.string().min(1, "Please select a residency tier"),
  excitedToBuild: z.string().min(10, "Please share at least 10 characters"),
  contribution: z.string().min(10, "Please share at least 10 characters"),
  seekingExperiences: z.array(z.string()).min(1, "Please select at least one experience"),
  wantHouseAccommodation: z.boolean().optional(),
  planningDevConnect: z.boolean().optional(),
  anythingElse: z.string().optional()
});
type FormData = z.infer<typeof formSchema>;
export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [experienceOptions, setExperienceOptions] = useState<string[]>([]);
  const [newExperience, setNewExperience] = useState("");
  const [hasAddedExperience, setHasAddedExperience] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const sanitizeInput = (value: string) => {
    // Basic HTML sanitization
    return value
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>?/gm, '')
      .trim();
  };

  useEffect(() => {
    const loadExperiences = async () => {
      try {
        const { data: community, error } = await supabase
          .from("communities")
          .select("experiences")
          .eq("name", "Vibe Code Residency")
          .maybeSingle();

        if (error) throw error;
        
        if (community?.experiences && community.experiences.length > 0) {
          setExperienceOptions(community.experiences);
        } else {
          // Fallback to default experiences if community doesn't exist or has no experiences
          setExperienceOptions([
            'Live healthy',
            'Yoga', 
            'Tango dance',
            'Volunteer with daily community lunches',
            'Learn to cook traditional Argentine food',
            'Creative writing',
            'Learn/play music',
            'Drawing or exploring art',
            'Practice meditation in nature',
            'Build a native app',
            'Build a social network',
            'Create content of what we are doing',
            'Attend a hackathon',
            'Build a hardware project'
          ]);
        }
      } catch (error) {
        console.error("Error loading experiences:", error);
        // Fallback to default experiences if loading fails
        setExperienceOptions([
          'Live healthy',
          'Yoga', 
          'Tango dance',
          'Volunteer with daily community lunches',
          'Learn to cook traditional Argentine food',
          'Creative writing',
          'Learn/play music',
          'Drawing or exploring art',
          'Practice meditation in nature',
          'Build a native app',
          'Build a social network',
          'Create content of what we are doing',
          'Attend a hackathon',
          'Build a hardware project'
        ]);
      }
    };

    loadExperiences();
  }, []);
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      residencyTier: "",
      excitedToBuild: "",
      contribution: "",
      seekingExperiences: [],
      wantHouseAccommodation: undefined,
      planningDevConnect: undefined,
      anythingElse: ""
    }
  });

  // Auto-select residency tier from URL query param (?tier=patron|standard|builder|scholarship)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("tier");
      if (!raw) return;
      const v = raw.toLowerCase();
      const allowed = ["patron", "standard", "builder", "scholarship"] as const;
      let mapped: FormData["residencyTier"] | null = null;
      if (allowed.includes(v as any)) {
        mapped = v as FormData["residencyTier"];
      } else {
        if (v.includes("patron")) mapped = "patron";
        else if (v.includes("standard")) mapped = "standard";
        else if (v.includes("builder")) mapped = "builder";
        else if (v.includes("scholarship")) mapped = "scholarship";
      }
      if (mapped) {
        form.setValue("residencyTier", mapped, { shouldValidate: true });
      }
    } catch (e) {
      console.warn("Unable to parse tier from URL", e);
    }
  }, [form]);

  const onSubmit = async (data: FormData) => {
    // Rate limiting - prevent rapid submissions
    const now = Date.now();
    if (now - lastSubmitTime < 10000) { // 10 second cooldown for applications
      toast({
        title: "Please wait",
        description: "Please wait a few seconds before submitting again.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    setLastSubmitTime(now);
    
    try {
      // Sanitize input data
      const sanitizedData = {
        fullName: sanitizeInput(data.fullName),
        email: sanitizeInput(data.email),
        residencyTier: sanitizeInput(data.residencyTier),
        excitedToBuild: sanitizeInput(data.excitedToBuild),
        contribution: sanitizeInput(data.contribution),
        seekingExperiences: data.seekingExperiences.map(exp => sanitizeInput(exp)),
        wantHouseAccommodation: data.wantHouseAccommodation || false,
        planningDevConnect: data.planningDevConnect || false,
        anythingElse: data.anythingElse ? sanitizeInput(data.anythingElse) : undefined
      };

      // First, try to get the Vibe Code Residency community ID (but don't fail if ambiguous/missing)
      let communityId: string | null = null;
      try {
        const { data: community, error: communityError } = await supabase
          .from("communities")
          .select("id")
          .eq("name", "Vibe Code Residency")
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (communityError) {
          console.warn("Community lookup failed, proceeding without community_id:", communityError);
        }
        if (community?.id) {
          communityId = community.id;
        } else {
          console.warn("No community found by that name; inserting application without community_id.");
        }
      } catch (e) {
        console.warn("Community lookup threw exception; proceeding without community_id:", e);
      }

      // Submit the application
      const { error } = await supabase.from("applications").insert({
        community_id: communityId ?? undefined,
        full_name: sanitizedData.fullName,
        email: sanitizedData.email,
        residency_tier: sanitizedData.residencyTier,
        excited_to_build: sanitizedData.excitedToBuild,
        contribution: sanitizedData.contribution,
        seeking_experiences: sanitizedData.seekingExperiences,
        want_house_accommodation: sanitizedData.wantHouseAccommodation,
        planning_dev_connect: sanitizedData.planningDevConnect,
        anything_else: sanitizedData.anythingElse
      });
      
      if (error) {
        throw error;
      }
      
      toast({
        title: "Application submitted!",
        description: "Thank you for your interest in the Vibe Code residency. We'll be in touch soon!"
      });
      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting application:", error);
      toast({
        title: "Error",
        description: "There was an issue submitting your application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Apply to Join Us 🪄</h2>
          <p className="text-lg text-muted-foreground">
            Ready to push the boundaries of what's possible? Tell us about yourself.
          </p>
        </div>

        {submitted && (
          <div className="mb-8 rounded-lg border bg-card p-6 text-center shadow-sm" aria-live="polite">
            <h3 className="text-2xl font-semibold mb-2">Application received 🎉</h3>
            <p className="text-muted-foreground">Thanks for applying! We'll be in touch soon.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={() => (window.location.href = "/")}>Back to site</Button>
              <Button variant="outline" onClick={() => setSubmitted(false)}>Submit another</Button>
            </div>
          </div>
        )}

        {!submitted && (
          <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField control={form.control} name="fullName" render={({
            field
          }) => <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            <FormField control={form.control} name="email" render={({
            field
          }) => <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="your@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            <FormField
              control={form.control}
              name="residencyTier"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Which residency tier are you interested in?</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a residency tier" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="patron">Patron Residency</SelectItem>
                      <SelectItem value="standard">Standard Residency</SelectItem>
                      <SelectItem value="builder">Builder Residency</SelectItem>
                      <SelectItem value="scholarship">Scholarship Residency</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="seekingExperiences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What experiences are you seeking here?</FormLabel>
                  <div className="grid grid-cols-1 gap-3 mt-3">
                    {experienceOptions.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={option}
                          checked={field.value?.includes(option)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              field.onChange([...field.value, option]);
                            } else {
                              field.onChange(field.value?.filter((value: string) => value !== option));
                            }
                          }}
                        />
                        <label
                          htmlFor={option}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {option}
                        </label>
                      </div>
                    ))}
                    
                    {!hasAddedExperience && (
                      <div className="flex items-center space-x-2 mt-4 p-3 border-2 border-dashed border-muted-foreground/30 rounded-lg">
                        <Input
                          placeholder="Add to the list..."
                          value={newExperience}
                          onChange={(e) => setNewExperience(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            if (newExperience.trim()) {
                              setExperienceOptions([...experienceOptions, newExperience.trim()]);
                              field.onChange([...field.value, newExperience.trim()]);
                              setNewExperience("");
                              setHasAddedExperience(true);
                            }
                          }}
                          disabled={!newExperience.trim()}
                        >
                          Add to the list
                        </Button>
                      </div>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField control={form.control} name="excitedToBuild" render={({
            field
          }) => <FormItem>
                  <FormLabel>What are you most excited to build?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell us about the project or idea that gets you most excited..." className="min-h-[100px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            <FormField control={form.control} name="contribution" render={({
            field
          }) => <FormItem>
                  <FormLabel>How would you love to contribute to this community?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Share your skills, expertise, or unique perspective you'd bring..." className="min-h-[100px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            <FormField
              control={form.control}
              name="wantHouseAccommodation"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I want to stay in the house (shared accommodation)
                    </FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Check this if you prefer staying in our shared house rather than getting your own place
                    </p>
                  </div>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="planningDevConnect"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I plan on going to DevConnect
                    </FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Check this if you're planning to attend DevConnect
                    </p>
                  </div>
                </FormItem>
              )}
            />

            <FormField control={form.control} name="anythingElse" render={({
            field
          }) => <FormItem>
                  <FormLabel>Anything else?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell us anything else you'd like to manifest or experience..." className="min-h-[80px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            <Button type="submit" className="w-full" disabled={isSubmitting} size="lg">
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </Form>
        )}
      </div>
    </section>;
}