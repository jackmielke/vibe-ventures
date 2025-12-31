import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Camera, Loader2, Save, User, Sparkles } from "lucide-react";
import { useUserRole } from "@/hooks/use-user-role";

interface UserProfile {
  id: string;
  name: string | null;
  bio: string | null;
  headline: string | null;
  avatar_url: string | null;
  profile_picture_url: string | null;
  telegram_username: string | null;
  twitter_handle: string | null;
  instagram_handle: string | null;
  interests_skills: string[] | null;
}

export function SettingsManager() {
  const [loggingOut, setLoggingOut] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { session } = useUserRole();

  useEffect(() => {
    if (session?.user?.id) {
      fetchProfile();
    }
  }, [session?.user?.id]);

  const fetchProfile = async () => {
    if (!session?.user?.id) return;
    
    try {
      const { data, error } = await supabase
        .from("users")
        .select("id, name, bio, headline, avatar_url, profile_picture_url, telegram_username, twitter_handle, instagram_handle, interests_skills")
        .eq("auth_user_id", session.user.id)
        .maybeSingle();
      
      if (error) throw error;
      setProfile(data);
    } catch (error: any) {
      console.error("Error fetching profile:", error);
      toast({
        title: "Error",
        description: "Failed to load profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from("users")
        .update({
          name: profile.name,
          bio: profile.bio,
          headline: profile.headline,
          telegram_username: profile.telegram_username?.replace(/@/g, "") || null,
          twitter_handle: profile.twitter_handle?.replace(/@/g, "") || null,
          instagram_handle: profile.instagram_handle?.replace(/@/g, "") || null,
          interests_skills: profile.interests_skills,
        })
        .eq("id", profile.id);
      
      if (error) throw error;
      
      toast({
        title: "Profile saved",
        description: "Your profile has been updated.",
      });
    } catch (error: any) {
      console.error("Error saving profile:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to save profile",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !profile) return;
    
    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }
    
    setUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${profile.id}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;
      
      // Upload to avatars bucket
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });
      
      if (uploadError) throw uploadError;
      
      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);
      
      // Update user profile with new avatar URL
      const { error: updateError } = await supabase
        .from("users")
        .update({ avatar_url: publicUrl })
        .eq("id", profile.id);
      
      if (updateError) throw updateError;
      
      setProfile({ ...profile, avatar_url: publicUrl });
      
      toast({
        title: "Photo uploaded",
        description: "Your profile photo has been updated!",
      });
    } catch (error: any) {
      console.error("Error uploading avatar:", error);
      toast({
        title: "Upload failed",
        description: error.message || "Failed to upload photo",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({
        title: "Signed out",
        description: "You have been logged out successfully.",
      });
      navigate("/");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to sign out",
        variant: "destructive",
      });
    } finally {
      setLoggingOut(false);
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return session?.user?.email?.charAt(0).toUpperCase() || "?";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 border-4 border-white bg-white/5 flex items-center justify-center animate-pulse" />
          <div className="h-8 w-32 bg-white/10 animate-pulse" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-white/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 border-4 border-white bg-white/5 flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-black text-white uppercase">Your Profile</h1>
      </div>

      {/* Profile Photo */}
      <Card className="bg-white/5 border-2 border-white/10">
        <CardHeader>
          <CardTitle className="text-white text-lg font-bold flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Profile Photo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Avatar className="w-24 h-24 border-4 border-white">
                <AvatarImage 
                  src={profile?.avatar_url || profile?.profile_picture_url || undefined} 
                  alt={profile?.name || "Profile"} 
                />
                <AvatarFallback className="bg-gradient-to-br from-lime-400 to-cyan-500 text-black font-black text-2xl">
                  {getInitials(profile?.name)}
                </AvatarFallback>
              </Avatar>
              <label className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                {uploading ? (
                  <Loader2 className="w-6 h-6 text-white animate-spin" />
                ) : (
                  <Camera className="w-6 h-6 text-white" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
            <div className="flex-1">
              <p className="text-white/70 text-sm">
                Click on your photo to upload a new one. Make it fun!
              </p>
              <p className="text-white/40 text-xs mt-1">
                Max size: 5MB. Formats: JPG, PNG, GIF
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Info */}
      <Card className="bg-white/5 border-2 border-white/10">
        <CardHeader>
          <CardTitle className="text-white text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            About You
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white/70">Name</Label>
            <Input
              id="name"
              value={profile?.name || ""}
              onChange={(e) => setProfile(p => p ? { ...p, name: e.target.value } : null)}
              placeholder="Your name"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="headline" className="text-white/70">Headline</Label>
            <Input
              id="headline"
              value={profile?.headline || ""}
              onChange={(e) => setProfile(p => p ? { ...p, headline: e.target.value } : null)}
              placeholder="e.g. Builder, Dreamer, Vibe Coder"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-white/70">Bio</Label>
            <Textarea
              id="bio"
              value={profile?.bio || ""}
              onChange={(e) => setProfile(p => p ? { ...p, bio: e.target.value } : null)}
              placeholder="Tell us about yourself... What are you vibing on? What do you love to build?"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/30 min-h-[120px] resize-none"
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card className="bg-white/5 border-2 border-white/10">
        <CardHeader>
          <CardTitle className="text-white text-lg font-bold">Social Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="telegram" className="text-white/70">Telegram</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">@</span>
              <Input
                id="telegram"
                value={profile?.telegram_username || ""}
                onChange={(e) => setProfile(p => p ? { ...p, telegram_username: e.target.value.replace(/@/g, "") } : null)}
                placeholder="username"
                className="bg-white/5 border-white/20 text-white placeholder:text-white/30 pl-8"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="twitter" className="text-white/70">Twitter/X</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">@</span>
              <Input
                id="twitter"
                value={profile?.twitter_handle || ""}
                onChange={(e) => setProfile(p => p ? { ...p, twitter_handle: e.target.value.replace(/@/g, "") } : null)}
                placeholder="username"
                className="bg-white/5 border-white/20 text-white placeholder:text-white/30 pl-8"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="instagram" className="text-white/70">Instagram</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">@</span>
              <Input
                id="instagram"
                value={profile?.instagram_handle || ""}
                onChange={(e) => setProfile(p => p ? { ...p, instagram_handle: e.target.value.replace(/@/g, "") } : null)}
                placeholder="username"
                className="bg-white/5 border-white/20 text-white placeholder:text-white/30 pl-8"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        disabled={saving}
        className="w-full h-14 bg-gradient-to-r from-lime-400 to-cyan-500 text-black font-black text-lg uppercase hover:opacity-90 border-0"
      >
        {saving ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="w-5 h-5 mr-2" />
            Save Profile
          </>
        )}
      </Button>

      {/* Account Actions */}
      <Card className="bg-white/5 border-2 border-white/10">
        <CardHeader>
          <CardTitle className="text-white text-lg font-bold">Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-white/50 text-sm">
            Signed in as {session?.user?.email}
          </p>
          <Button
            onClick={handleLogout}
            disabled={loggingOut}
            variant="outline"
            className="w-full border-2 border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300 h-12"
          >
            <LogOut className="w-4 h-4 mr-2" />
            {loggingOut ? "Signing out..." : "Sign Out"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
