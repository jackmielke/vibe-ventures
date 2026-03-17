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
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Globe, Github, Linkedin, Instagram, Link2, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const BACKGROUND_OPTIONS = [
  "Solopreneur",
  "Startup founder",
  "Engineer at a company",
  "Designer / Creative",
  "Artist",
  "Filmmaker",
  "Non-technical but AI-curious",
  "Student",
  "Other",
] as const;

const REFERRAL_OPTIONS = [
  "Twitter / X",
  "A friend",
  "Edge Esmeralda",
  "LinkedIn",
  "Podcast / media",
  "Other",
] as const;

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  backgroundExperience: z.array(z.string()).min(1, "Please select at least one option"),
  backgroundOther: z.string().optional(),
  company: z.string().optional(),
  excitedToBuild: z.string().min(10, "Please share at least 10 characters"),
  contribution: z.string().min(10, "Please share at least 10 characters"),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  xHandle: z.string().optional(),
  instagramHandle: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  portfolioUrl: z.string().url().optional().or(z.literal("")),
  substackUrl: z.string().url().optional().or(z.literal("")),
  availableFrom: z.date().optional(),
  availableTo: z.date().optional(),
  referralSource: z.string().optional(),
  housingSorted: z.boolean().optional(),
  needHousing: z.boolean().optional(),
  anythingElse: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const inputClass = "bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40";
const labelClass = "text-white font-bold uppercase tracking-wide text-sm";

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const sanitizeInput = (value: string) =>
    value.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").replace(/<[^>]*>?/gm, "").trim();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      backgroundExperience: [],
      backgroundOther: "",
      company: "",
      excitedToBuild: "",
      contribution: "",
      websiteUrl: "",
      xHandle: "",
      instagramHandle: "",
      linkedinUrl: "",
      githubUrl: "",
      portfolioUrl: "",
      substackUrl: "",
      referralSource: "",
      housingSorted: undefined,
      needHousing: undefined,
      anythingElse: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    const now = Date.now();
    if (now - lastSubmitTime < 10000) {
      toast({ title: "Please wait", description: "Please wait a few seconds before submitting again.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    setLastSubmitTime(now);

    try {
      let communityId: string | null = null;
      try {
        const { data: community } = await supabase
          .from("communities").select("id").eq("name", "Vibe Code Residency")
          .order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (community?.id) communityId = community.id;
      } catch (e) {
        console.warn("Community lookup failed:", e);
      }

      const { error } = await supabase.from("applications").insert({
        community_id: communityId ?? undefined,
        full_name: sanitizeInput(data.fullName),
        email: sanitizeInput(data.email),
        background_experience: data.backgroundExperience,
        excited_to_build: sanitizeInput(data.excitedToBuild),
        contribution: sanitizeInput(data.contribution),
        website_url: data.websiteUrl || null,
        x_handle: data.xHandle ? sanitizeInput(data.xHandle) : null,
        instagram_handle: data.instagramHandle ? sanitizeInput(data.instagramHandle) : null,
        linkedin_url: data.linkedinUrl || null,
        github_url: data.githubUrl || null,
        portfolio_url: data.portfolioUrl || null,
        available_from: data.availableFrom ? format(data.availableFrom, "yyyy-MM-dd") : null,
        available_to: data.availableTo ? format(data.availableTo, "yyyy-MM-dd") : null,
        referral_source: data.referralSource || null,
        housing_sorted: data.housingSorted || false,
        need_housing: data.needHousing || false,
        anything_else: data.anythingElse ? sanitizeInput(data.anythingElse) : undefined,
      } as any);

      if (error) throw error;

      toast({ title: "Application submitted!", description: "Thank you for your interest in the Vibe Code residency. We'll be in touch soon!" });
      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting application:", error);
      toast({ title: "Error", description: "There was an issue submitting your application. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="border border-white/10 bg-white/5 backdrop-blur-md p-8 text-center rounded-2xl">
            <h3 className="text-2xl font-bold mb-2">Application received</h3>
            <p className="text-white/60">Thanks for applying! We'll be in touch soon.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={() => (window.location.href = "/")} className="bg-white text-black font-bold hover:bg-white/90">Back to site</Button>
              <Button variant="outline" onClick={() => setSubmitted(false)} className="border-white/20 text-white hover:bg-white/10">Submit another</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Join Us</h2>
          <p className="text-lg text-white/60">Ready to push the boundaries of what's possible? Let's build together.<br />Tell us about yourself.</p>
        </div>

        <div className="border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

              {/* ── Basic Info ── */}
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">About You</h3>

                <FormField control={form.control} name="fullName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Full Name</FormLabel>
                    <FormControl><Input placeholder="Your full name" {...field} className={inputClass} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Email</FormLabel>
                    <FormControl><Input type="email" placeholder="your@email.com" {...field} className={inputClass} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              {/* ── Background Multi-Select ── */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Background & Experience</h3>
                <FormField control={form.control} name="backgroundExperience" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>What's your background? <span className="font-normal normal-case text-white/40">(select all that apply)</span></FormLabel>
                    <div className="grid grid-cols-2 gap-2">
                      {BACKGROUND_OPTIONS.map((option) => {
                        const isSelected = field.value.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              const next = isSelected
                                ? field.value.filter((v) => v !== option)
                                : [...field.value, option];
                              field.onChange(next);
                            }}
                            className={cn(
                              "px-3 py-2.5 rounded-lg border text-sm text-left transition-all duration-150",
                              isSelected
                                ? "border-white/40 bg-white/15 text-white font-medium"
                                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:border-white/20"
                            )}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />

                {form.watch("backgroundExperience").includes("Other") && (
                  <FormField control={form.control} name="backgroundOther" render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Tell us more about what you do</FormLabel>
                      <FormControl>
                        <Input placeholder="Describe your background..." {...field} className={inputClass} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                )}

                <FormField control={form.control} name="company" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Company / Organization <span className="font-normal normal-case text-white/40">(optional)</span></FormLabel>
                    <FormControl>
                      <Input placeholder="Where do you work?" {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              {/* ── What are you building ── */}
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Your Vision</h3>

                <FormField control={form.control} name="excitedToBuild" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>What are you most excited to build?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us about the project or idea that gets you most excited..." className={cn("min-h-[100px]", inputClass)} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="contribution" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>How would you love to contribute to this community?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Share your skills, expertise, or unique perspective you'd bring..." className={cn("min-h-[100px]", inputClass)} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              {/* ── Social Links ── */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Links & Socials</h3>
                <p className="text-sm text-white/40">Share any profiles so we can learn more about you. All optional.</p>

                <div className="space-y-3">
                  <FormField control={form.control} name="websiteUrl" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <Globe size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="https://yoursite.com" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="xHandle" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <svg className="text-white/40 shrink-0 w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        <FormControl><Input placeholder="@yourhandle" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="instagramHandle" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <Instagram size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="@yourhandle" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="linkedinUrl" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <Linkedin size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="https://linkedin.com/in/you" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="githubUrl" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <Github size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="https://github.com/you" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="substackUrl" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <BookOpen size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="https://yourname.substack.com" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="portfolioUrl" render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center gap-3">
                        <Link2 size={16} className="text-white/40 shrink-0 w-4" />
                        <FormControl><Input placeholder="https://portfolio-or-demo.com" {...field} className={inputClass} /></FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* ── Availability ── */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Availability</h3>
                <p className="text-sm text-white/40">When are you available to attend? (optional)</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="availableFrom" render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className={labelClass}>From</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button variant="outline" className={cn("justify-start text-left font-normal", inputClass, !field.value && "text-white/30")}>
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value ? format(field.value, "PPP") : "Start date"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-black/90 border-white/20" align="start">
                          <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus className="p-3 pointer-events-auto"
                            classNames={{
                              caption_label: "text-white text-sm font-medium",
                              nav_button: "h-7 w-7 bg-transparent p-0 text-white/60 hover:text-white border border-white/20 hover:bg-white/10",
                              head_cell: "text-white/50 rounded-md w-9 font-normal text-[0.8rem]",
                              day: "h-9 w-9 p-0 font-normal text-white/80 hover:bg-white/10 hover:text-white rounded-md",
                              day_selected: "bg-white text-black hover:bg-white/90 hover:text-black focus:bg-white focus:text-black",
                              day_today: "bg-white/20 text-white",
                              day_outside: "text-white/20 opacity-50",
                              day_disabled: "text-white/20 opacity-50",
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="availableTo" render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className={labelClass}>To</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button variant="outline" className={cn("justify-start text-left font-normal", inputClass, !field.value && "text-white/30")}>
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value ? format(field.value, "PPP") : "End date"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-black/90 border-white/20" align="start">
                          <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus className="p-3 pointer-events-auto"
                            classNames={{
                              caption_label: "text-white text-sm font-medium",
                              nav_button: "h-7 w-7 bg-transparent p-0 text-white/60 hover:text-white border border-white/20 hover:bg-white/10",
                              head_cell: "text-white/50 rounded-md w-9 font-normal text-[0.8rem]",
                              day: "h-9 w-9 p-0 font-normal text-white/80 hover:bg-white/10 hover:text-white rounded-md",
                              day_selected: "bg-white text-black hover:bg-white/90 hover:text-black focus:bg-white focus:text-black",
                              day_today: "bg-white/20 text-white",
                              day_outside: "text-white/20 opacity-50",
                              day_disabled: "text-white/20 opacity-50",
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* ── Referral ── */}
              <FormField control={form.control} name="referralSource" render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>How did you hear about us?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className={inputClass}>
                        <SelectValue placeholder="Select one..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-black/95 border-white/20 text-white">
                      {REFERRAL_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt} className="focus:bg-white/10 focus:text-white">{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />

              {/* ── Housing ── */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Housing</h3>

                <FormField control={form.control} name="housingSorted" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 border border-white/10 bg-white/5 p-4 rounded-lg">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} className="border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-black" />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-white">I have housing sorted already</FormLabel>
                      <p className="text-sm text-white/50">Check this if you've already arranged your own accommodation</p>
                    </div>
                  </FormItem>
                )} />

                <FormField control={form.control} name="needHousing" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 border border-white/10 bg-white/5 p-4 rounded-lg">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} className="border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-black" />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-white">I need to find housing</FormLabel>
                      <p className="text-sm text-white/50">Check this if you'd like help or suggestions for finding a place to stay</p>
                    </div>
                  </FormItem>
                )} />
              </div>

              {/* ── Anything Else ── */}
              <FormField control={form.control} name="anythingElse" render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Anything else?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell us anything else you'd like to manifest or experience..." className={cn("min-h-[80px]", inputClass)} {...field} />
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
      </div>
    </section>
  );
}
