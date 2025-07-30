import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/components/ui/use-toast";
const experienceOptions = [
  "Build a native app",
  "Build a VR game/experience",
  "Vibe launch a token for my projects",
  "Hang out with kids",
  "Tango dance",
  "Yoga",
  "Jiu-jitsu",
  "Build a social network",
  "Volunteer with daily community lunches",
  "Attend a hackathon",
  "Run a hackathon",
  "Drawing or exploring art",
  "Ride a horse",
  "Fundraise for my startup",
  "Learn photography and film Patagonia",
  "Go hiking or rock climbing",
  "Stargaze and learn constellations",
  "Learn to cook traditional Argentine food",
  "Start a podcast from Patagonia",
  "Learn Spanish with locals",
  "Build a hardware/IoT project",
  "Write a blog or newsletter",
  "Learn music or play instruments together",
  "Practice meditation in nature",
  "Organize community game nights",
  "Learn about local wildlife and ecology",
  "Start a creative writing project",
  "Learn sustainable living practices",
  "Build an art installation for the space",
  "Practice public speaking or storytelling"
];

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  excitedToBuild: z.string().min(10, "Please share at least 10 characters"),
  contribution: z.string().min(10, "Please share at least 10 characters"),
  seekingExperiences: z.array(z.string()).min(1, "Please select at least one experience"),
  anythingElse: z.string().optional()
});
type FormData = z.infer<typeof formSchema>;
export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    toast
  } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      excitedToBuild: "",
      contribution: "",
      seekingExperiences: [],
      anythingElse: ""
    }
  });
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // First, get the Vibe Code residency community ID
      const {
        data: community,
        error: communityError
      } = await supabase.from("communities").select("id").eq("name", "Vibe Code Residency").single();
      if (communityError) {
        throw new Error("Could not find the Vibe Code community");
      }

      // Submit the application
      const {
        error
      } = await supabase.from("applications").insert({
        community_id: community.id,
        full_name: data.fullName,
        email: data.email,
        excited_to_build: data.excitedToBuild,
        contribution: data.contribution,
        seeking_experiences: data.seekingExperiences,
        anything_else: data.anythingElse
      });
      if (error) {
        throw error;
      }
      toast({
        title: "Application submitted!",
        description: "Thank you for your interest in the Vibe Code residency. We'll be in touch soon!"
      });
      form.reset();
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
                  </div>
                  <FormMessage />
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
      </div>
    </section>;
}