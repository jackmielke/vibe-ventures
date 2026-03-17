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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, Github, Linkedin, Instagram, Link2, BookOpen, ExternalLink, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import astronautImg from "@/assets/astronaut-balloon.png";

const WEEKS = [
  {
    id: "week1",
    label: "Week 1: June 1-7",
    title: "Protocols for Flourishing",
    topics: "Health & Longevity, Consciousness, Wellbeing, Bio & Neuro",
  },
  {
    id: "week2",
    label: "Week 2: June 8-14",
    title: "Intelligence and Autonomy",
    topics: "AI, Governance & Coordination, Hard Tech, Privacy, d/acc",
  },
  {
    id: "week3",
    label: "Week 3: June 15-21",
    title: "Emergent Futures & World Building",
    topics: "Art & Culture, Decentralized Tech, Creative AI & Technologies, Spatial Computing",
  },
  {
    id: "week4",
    label: "Week 4: June 22-27",
    title: "Environments of Tomorrow",
    topics: "New Urbanism, Education, Energy & Climate, Food Systems",
  },
] as const;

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

// Allow URLs with or without protocol
const optionalUrl = z.string()
  .optional()
  .or(z.literal(""))
  .transform((val) => {
    if (!val || val.trim() === "") return "";
    const trimmed = val.trim();
    // If it looks like a domain but has no protocol, add https://
    if (trimmed && !trimmed.startsWith("http://") && !trimmed.startsWith("https://") && trimmed.includes(".")) {
      return `https://${trimmed}`;
    }
    return trimmed;
  })
  .pipe(z.string().url("Please enter a valid URL (e.g. yoursite.com)").optional().or(z.literal("")));

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  telegramHandle: z.string().optional(),
  backgroundExperience: z.array(z.string()).min(1, "Please select at least one option"),
  backgroundOther: z.string().optional(),
  company: z.string().optional(),
  excitedToBuild: z.string().min(10, "Please write at least 10 characters"),
  contribution: z.string().min(10, "Please write at least 10 characters"),
  websiteUrl: optionalUrl,
  xHandle: z.string().optional(),
  instagramHandle: z.string().optional(),
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  portfolioUrl: optionalUrl,
  substackUrl: optionalUrl,
  availableWeeks: z.array(z.string()).optional(),
  referralSource: z.string().optional(),
  housingSorted: z.boolean().optional(),
  needHousing: z.boolean().optional(),
  anythingElse: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const inputClass = "bg-white/5 border-white/20 text-white placeholder:text-white/30 focus:border-white/40";
const labelClass = "text-white font-bold uppercase tracking-wide text-sm";

function WeekCard({ week, isSelected, onToggle }: { week: typeof WEEKS[number]; isSelected: boolean; onToggle: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={cn(
      "rounded-lg border transition-all duration-150",
      isSelected ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
    )}>
      <div className="w-full px-4 py-3 text-left cursor-pointer" onClick={onToggle} role="button" tabIndex={0}>
        <div className="flex items-center justify-between">
          <div>
            <span className={cn("font-bold text-sm", isSelected ? "text-white" : "text-white/60")}>{week.label}</span>
            <span className={cn("ml-2 text-sm", isSelected ? "text-white/70" : "text-white/40")}>{week.title}</span>
          </div>
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
            className="text-white/40 hover:text-white/70 p-1 cursor-pointer"
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
        </div>
      </div>
      {expanded && (
        <div className="px-4 pb-3 text-sm text-white/50 border-t border-white/5 pt-2">
          {week.topics}
        </div>
      )}
    </div>
  );
}

function SuccessAnimation({ onBack, onSubmitAnother }: { onBack: () => void; onSubmitAnother: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <section className="py-20 px-4 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-lg mx-auto text-center relative">
        {/* Floating astronaut */}
        <div
          className={cn(
            "transition-all duration-[2000ms] ease-out",
            phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          )}
        >
          <img
            src={astronautImg}
            alt="Astronaut floating with a heart balloon"
            className="w-48 md:w-56 mx-auto mb-8 drop-shadow-[0_0_40px_rgba(255,100,100,0.3)]"
            style={{
              animation: "float-astronaut 6s ease-in-out infinite",
            }}
          />
        </div>

        {/* Sparkle particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${10 + Math.random() * 80}%`,
                animation: `sparkle-float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: 0.4 + Math.random() * 0.5,
              }}
            />
          ))}
        </div>

        {/* Main text */}
        <div
          className={cn(
            "transition-all duration-1000 ease-out",
            phase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-sm text-white/80 font-medium">Application received</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-3">
            You're in the queue, explorer
          </h3>
          <p className="text-lg text-white/50 mb-2">
            Something extraordinary is being prepared for you.
          </p>
          <p className="text-sm text-white/30">
            We'll be in touch soon — keep your eyes on the stars.
          </p>
        </div>

        {/* Buttons */}
        <div
          className={cn(
            "mt-10 flex justify-center gap-3 transition-all duration-700 ease-out",
            phase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          <Button onClick={onBack} className="bg-white text-black font-bold hover:bg-white/90">
            Back to site
          </Button>
          <Button variant="outline" onClick={onSubmitAnother} className="border-white/20 text-white hover:bg-white/10">
            Submit another
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes float-astronaut {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          33% { transform: translateY(-18px) rotate(1deg); }
          66% { transform: translateY(-8px) rotate(-1deg); }
        }
        @keyframes sparkle-float {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { transform: translateY(-20px) scale(1.8); opacity: 0.8; }
        }
      `}</style>
    </section>
  );
}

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
      telegramHandle: "",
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
      // Edge Esmeralda community
      const communityId = "bb93af8f-3d13-458e-a580-207d374bbe39";

      const { error } = await supabase.from("applications").insert({
        community_id: communityId,
        full_name: sanitizeInput(data.fullName),
        email: sanitizeInput(data.email),
        telegram_handle: data.telegramHandle ? sanitizeInput(data.telegramHandle) : null,
        background_experience: data.backgroundExperience,
        excited_to_build: sanitizeInput(data.excitedToBuild),
        contribution: sanitizeInput(data.contribution),
        website_url: data.websiteUrl || null,
        x_handle: data.xHandle ? sanitizeInput(data.xHandle) : null,
        instagram_handle: data.instagramHandle ? sanitizeInput(data.instagramHandle) : null,
        linkedin_url: data.linkedinUrl || null,
        github_url: data.githubUrl || null,
        portfolio_url: data.portfolioUrl || null,
        available_from: null,
        available_to: null,
        residency_tier: data.availableWeeks?.length ? data.availableWeeks.join(", ") : null,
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
    return <SuccessAnimation onBack={() => (window.location.href = "/")} onSubmitAnother={() => setSubmitted(false)} />;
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

                <FormField control={form.control} name="telegramHandle" render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Telegram Handle</FormLabel>
                    <FormControl><Input placeholder="@yourtelegram" {...field} className={inputClass} /></FormControl>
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

                <FormField control={form.control} name="excitedToBuild" render={({ field }) => {
                  const charCount = field.value?.length || 0;
                  return (
                    <FormItem>
                      <FormLabel className={labelClass}>What are you most excited to build?</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about the project or idea that gets you most excited..." className={cn("min-h-[100px]", inputClass)} {...field} />
                      </FormControl>
                      {charCount > 0 && charCount < 10 && (
                        <p className="text-xs text-amber-400/80">{10 - charCount} more character{10 - charCount !== 1 ? 's' : ''} needed (minimum 10)</p>
                      )}
                      <FormMessage />
                    </FormItem>
                  );
                }} />

                <FormField control={form.control} name="contribution" render={({ field }) => {
                  const charCount = field.value?.length || 0;
                  return (
                    <FormItem>
                      <FormLabel className={labelClass}>How would you love to contribute to this community?</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Share your skills, expertise, or unique perspective you'd bring..." className={cn("min-h-[100px]", inputClass)} {...field} />
                      </FormControl>
                      {charCount > 0 && charCount < 10 && (
                        <p className="text-xs text-amber-400/80">{10 - charCount} more character{10 - charCount !== 1 ? 's' : ''} needed (minimum 10)</p>
                      )}
                      <FormMessage />
                    </FormItem>
                  );
                }} />
              </div>

              {/* ── Availability ── */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Availability</h3>
                <p className="text-sm text-white/40">
                  Which weeks are you interested in attending?{" "}
                  <a href="https://www.edgeesmeralda.com/blog/edge-esmeralda-2025-weekly-themes" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white underline inline-flex items-center gap-1">
                    Read more about the weekly themes <ExternalLink size={12} />
                  </a>
                </p>

                <FormField control={form.control} name="availableWeeks" render={({ field }) => (
                  <FormItem>
                    <div className="space-y-2">
                      {/* Full Month option */}
                      {(() => {
                        const allSelected = WEEKS.every(w => field.value?.includes(w.id));
                        return (
                          <button
                            type="button"
                            onClick={() => field.onChange(allSelected ? [] : WEEKS.map(w => w.id))}
                            className={cn(
                              "w-full px-4 py-3 rounded-lg border text-left transition-all duration-150",
                              allSelected
                                ? "border-white/40 bg-white/15 text-white font-medium"
                                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:border-white/20"
                            )}
                          >
                            <span className="font-bold">Full Month</span>
                            <span className="text-white/40 ml-2 text-sm">June 1-27</span>
                          </button>
                        );
                      })()}

                      {WEEKS.map((week) => {
                        const isSelected = field.value?.includes(week.id) || false;
                        return (
                          <WeekCard
                            key={week.id}
                            week={week}
                            isSelected={isSelected}
                            onToggle={() => {
                              const next = isSelected
                                ? (field.value || []).filter((v) => v !== week.id)
                                : [...(field.value || []), week.id];
                              field.onChange(next);
                            }}
                          />
                        );
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />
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

              {/* ── Social Links (at the bottom) ── */}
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
