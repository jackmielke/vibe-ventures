import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
export const SponsorForm = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    contact_name: "",
    email: "",
    phone: "",
    sponsorship_level: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const { toast } = useToast();
  const sanitizeInput = (value: string) => {
    // Basic HTML sanitization - preserve spaces and line breaks
    return value
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<(?!br\s*\/?>)[^>]*>/gm, '') // Allow <br> tags but remove other HTML
      .trim();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value);
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }));
  };
  const validateForm = () => {
    const errors = [];
    
    if (!formData.company_name.trim()) errors.push("Company name is required");
    if (!formData.contact_name.trim()) errors.push("Contact name is required");
    if (!formData.email.trim()) errors.push("Email is required");
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      errors.push("Please enter a valid email address");
    }
    
    // Phone validation (if provided)
    if (formData.phone && formData.phone.length > 0) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
        errors.push("Please enter a valid phone number");
      }
    }
    
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Rate limiting - prevent rapid submissions
    const now = Date.now();
    if (now - lastSubmitTime < 5000) { // 5 second cooldown
      toast({
        title: "Please wait",
        description: "Please wait a few seconds before submitting again.",
        variant: "destructive"
      });
      return;
    }
    
    // Validate form
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      toast({
        title: "Validation Error",
        description: validationErrors.join(", "),
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    setLastSubmitTime(now);
    
    try {
      const { error } = await supabase.from("sponsors").insert([formData]);
      if (error) throw error;
      
      toast({
        title: "Thank you!",
        description: "Your sponsorship application has been submitted successfully."
      });

      // Reset form
      setFormData({
        company_name: "",
        contact_name: "",
        email: "",
        phone: "",
        sponsorship_level: "",
        message: ""
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit sponsorship application",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <Card className="w-full max-w-2xl mx-auto overflow-hidden">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="text-xl sm:text-2xl break-words">Sponsor Application</CardTitle>
        <CardDescription className="break-words">
          Join us in supporting the Vibe Code Residency community
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="company_name" className="text-sm">Company Name *</Label>
              <Input id="company_name" name="company_name" value={formData.company_name} onChange={handleInputChange} required className="w-full" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact_name" className="text-sm">Contact Name *</Label>
              <Input id="contact_name" name="contact_name" value={formData.contact_name} onChange={handleInputChange} required className="w-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm">Email *</Label>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required className="w-full" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm">Phone</Label>
              <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className="w-full" />
            </div>
          </div>

          

          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm">Message</Label>
            <Textarea id="message" name="message" placeholder="Tell us about your sponsorship goals and how you'd like to support the community..." value={formData.message} onChange={handleInputChange} className="min-h-[100px] sm:min-h-[120px] w-full" />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </CardContent>
    </Card>;
};