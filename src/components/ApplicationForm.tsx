import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  excitedToBuild: z.string().min(10, "Please share at least 10 characters"),
  contribution: z.string().min(10, "Please share at least 10 characters"),
  wantHouseAccommodation: z.boolean().optional(),
  planningDevConnect: z.boolean().optional(),
  anythingElse: z.string().optional()
});
type FormData = z.infer<typeof formSchema>;
export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const sanitizeInput = (value: string) => {
    return value
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>?/gm, '')
      .trim();
  };

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      excitedToBuild: "",
      contribution: "",
      wantHouseAccommodation: undefined,
      planningDevConnect: undefined,
      anythingElse: ""
    }
  });

  const onSubmit = async (data: FormData) => {
    const now = Date.now();
    if (now - lastSubmitTime < 10000) {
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
      const sanitizedData = {
        fullName: sanitizeInput(data.fullName),
        email: sanitizeInput(data.email),
        excitedToBuild: sanitizeInput(data.excitedToBuild),
        contribution: sanitizeInput(data.contribution),
        wantHouseAccommodation: data.wantHouseAccommodation || false,
        planningDevConnect: data.planningDevConnect || false,
        anythingElse: data.anythingElse ? sanitizeInput(data.anythingElse) : undefined
      };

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
        }
      } catch (e) {
        console.warn("Community lookup threw exception; proceeding without community_id:", e);
      }

      const { error } = await supabase.from("applications").insert({
        community_id: communityId ?? undefined,
        full_name: sanitizedData.fullName,
        email: sanitizedData.email,
        excited_to_build: sanitizedData.excitedToBuild,
        contribution: sanitizedData.contribution,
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

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Apply to Join
          </h2>
          <p className="text-lg text-white/60">
            Ready to push the boundaries of what's possible? Tell us about yourself.
          </p>
        </div>

        {submitted && (
          <div className="mb-8 border border-white/10 bg-white/5 backdrop-blur-md p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Application received</h3>
            <p className="text-white/60">Thanks for applying! We'll be in touch soon.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={() => (window.location.href = "/")} className="bg-white text-black font-bold hover:bg-white/90">Back to site</Button>
              <Button variant="outline" onClick={() => setSubmitted(false)} className="border-white/20 text-white hover:bg-white/10">Submit another</Button>
            </div>
          </div>
        )}

        {!submitted && (
          <div className="border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="fullName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-bold uppercase tracking-wide text-sm">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your full name" {...field} className="bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-bold uppercase tracking-wide text-sm">Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="your@email.com" {...field} className="bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="excitedToBuild" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-bold uppercase tracking-wide text-sm">What are you most excited to build?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us about the project or idea that gets you most excited..." className="min-h-[100px] bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="contribution" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-bold uppercase tracking-wide text-sm">How would you love to contribute to this community?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Share your skills, expertise, or unique perspective you'd bring..." className="min-h-[100px] bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField
                  control={form.control}
                  name="wantHouseAccommodation"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 border border-white/10 bg-white/5 p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-black"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-white">
                          I want to stay in the house (shared accommodation)
                        </FormLabel>
                        <p className="text-sm text-white/50">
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
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 border border-white/10 bg-white/5 p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-black"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-white">
                          I plan on going to DevConnect
                        </FormLabel>
                        <p className="text-sm text-white/50">
                          Check this if you're planning to attend DevConnect
                        </p>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField control={form.control} name="anythingElse" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-bold uppercase tracking-wide text-sm">Anything else?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us anything else you'd like to manifest or experience..." className="min-h-[80px] bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <Button type="submit" className="w-full bg-white text-black font-black text-lg uppercase tracking-wide hover:bg-white/90 py-6" disabled={isSubmitting} size="lg">
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </Form>
          </div>
        )}
      </div>
    </section>
  );
}
