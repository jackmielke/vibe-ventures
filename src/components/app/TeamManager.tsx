import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Plus, Mail, MessageCircle, Crown, User, Users } from "lucide-react";

// Hardcoded Vibe Ventures communities
const VIBE_COMMUNITIES = [
  {
    id: "4202857f-13fd-4407-8906-3f8ffe63e510",
    name: "Vibe Code Residency",
  },
  {
    id: "f6850f7e-3744-4e3c-bac3-7fe63242ad42",
    name: "Edge City Patagonia",
  },
];

interface TeamMember {
  id: string;
  role: string;
  group_name: string | null;
  notes: string | null;
  joined_at: string;
  user_id: string;
  name: string | null;
  email: string | null;
  bio: string | null;
  headline: string | null;
  avatar_url: string | null;
  profile_picture_url: string | null;
  telegram_username: string | null;
}

export function TeamManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const communityParam = searchParams.get("community");
  
  const [selectedCommunity, setSelectedCommunity] = useState(
    communityParam && VIBE_COMMUNITIES.find(c => c.id === communityParam)
      ? communityParam
      : VIBE_COMMUNITIES[0].id
  );
  
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // New member form state
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    bio: "",
    headline: "",
    telegram_username: "",
    role: "member",
  });

  useEffect(() => {
    fetchMembers();
  }, [selectedCommunity]);

  const handleCommunityChange = (communityId: string) => {
    setSelectedCommunity(communityId);
    setSearchParams({ community: communityId });
  };

  const fetchMembers = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("community_members")
        .select(`
          id, role, group_name, notes, joined_at, user_id,
          users!community_members_user_id_fkey (
            id, name, email, bio, headline, avatar_url, 
            profile_picture_url, telegram_username
          )
        `)
        .eq("community_id", selectedCommunity)
        .order("role", { ascending: false });

      if (error) throw error;

      const formattedMembers: TeamMember[] = (data || []).map((cm: any) => ({
        id: cm.id,
        role: cm.role,
        group_name: cm.group_name,
        notes: cm.notes,
        joined_at: cm.joined_at,
        user_id: cm.user_id,
        name: cm.users.name,
        email: cm.users.email,
        bio: cm.users.bio,
        headline: cm.users.headline,
        avatar_url: cm.users.avatar_url,
        profile_picture_url: cm.users.profile_picture_url,
        telegram_username: cm.users.telegram_username,
      }));

      setMembers(formattedMembers);
    } catch (error) {
      console.error("Error fetching members:", error);
      toast.error("Failed to load team members");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMember = async () => {
    if (!newMember.name || !newMember.email) {
      toast.error("Name and email are required");
      return;
    }

    setIsSubmitting(true);
    try {
      // First, create a user record
      const { data: userData, error: userError } = await supabase
        .from("users")
        .insert({
          name: newMember.name,
          email: newMember.email,
          bio: newMember.bio || null,
          headline: newMember.headline || null,
          telegram_username: newMember.telegram_username || null,
          universal_id: crypto.randomUUID().slice(0, 8),
        })
        .select()
        .single();

      if (userError) throw userError;

      // Then add them to the community
      const { error: memberError } = await supabase
        .from("community_members")
        .insert({
          community_id: selectedCommunity,
          user_id: userData.id,
          role: newMember.role,
        });

      if (memberError) throw memberError;

      toast.success("Team member added!");
      setIsAddDialogOpen(false);
      setNewMember({
        name: "",
        email: "",
        bio: "",
        headline: "",
        telegram_username: "",
        role: "member",
      });
      fetchMembers();
    } catch (error: any) {
      console.error("Error adding member:", error);
      toast.error(error.message || "Failed to add member");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-amber-400";
      case "moderator":
        return "bg-purple-400";
      default:
        return "bg-cyan-400";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-3 w-3" />;
      case "moderator":
        return <Users className="h-3 w-3" />;
      default:
        return <User className="h-3 w-3" />;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-32 bg-black/10" />
          <Skeleton className="h-10 w-10 bg-black/10" />
        </div>
        <div className="grid gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full bg-black/10" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-xl font-black text-black uppercase">Team</h2>
            <Select value={selectedCommunity} onValueChange={handleCommunityChange}>
              <SelectTrigger className="w-auto max-w-[200px] bg-white border-2 border-black text-black text-sm h-8 font-bold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-2 border-black">
                {VIBE_COMMUNITIES.map((community) => (
                  <SelectItem key={community.id} value={community.id} className="text-black font-bold">
                    {community.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-black/50">{members.length} members</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="icon" 
              className="h-10 w-10 bg-cyan-400 border-4 border-black hover:bg-cyan-500"
            >
              <Plus className="h-5 w-5 text-black" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-md">
            <DialogHeader>
              <DialogTitle className="font-black uppercase">Add Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-bold">Name *</Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="headline" className="font-bold">Headline</Label>
                <Input
                  id="headline"
                  placeholder="e.g. Community Lead, Developer"
                  value={newMember.headline}
                  onChange={(e) => setNewMember({ ...newMember, headline: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio" className="font-bold">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Short bio..."
                  value={newMember.bio}
                  onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })}
                  className="bg-white border-2 border-black resize-none"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telegram" className="font-bold">Telegram Username</Label>
                <Input
                  id="telegram"
                  placeholder="@username"
                  value={newMember.telegram_username}
                  onChange={(e) => setNewMember({ ...newMember, telegram_username: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="font-bold">Role</Label>
                <Select
                  value={newMember.role}
                  onValueChange={(value) => setNewMember({ ...newMember, role: value })}
                >
                  <SelectTrigger className="bg-white border-2 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-2 border-black">
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="moderator">Moderator</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleAddMember} 
                className="w-full bg-black text-white hover:bg-black/80 border-4 border-black font-black uppercase"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Adding..." : "Add Member"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Members List */}
      <div className="grid gap-3">
        {members.map((member) => (
          <Card 
            key={member.id} 
            className="bg-white border-4 border-black hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all cursor-pointer"
            onClick={() => setSelectedMember(member)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-black">
                  <AvatarImage 
                    src={member.avatar_url || member.profile_picture_url || undefined} 
                    alt={member.name || "Member"} 
                  />
                  <AvatarFallback className={`${getRoleColor(member.role)} text-black font-black`}>
                    {getInitials(member.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-black truncate">
                      {member.name || "Unknown"}
                    </h3>
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 border-2 border-black ${getRoleColor(member.role)} text-black font-bold uppercase`}>
                      {getRoleIcon(member.role)}
                      {member.role}
                    </span>
                  </div>
                  {member.headline && (
                    <p className="text-sm text-black/50 truncate">{member.headline}</p>
                  )}
                  <div className="flex items-center gap-3 mt-1">
                    {member.email && (
                      <span className="flex items-center gap-1 text-xs text-black/40">
                        <Mail className="h-3 w-3" />
                        <span className="truncate max-w-[150px]">{member.email}</span>
                      </span>
                    )}
                    {member.telegram_username && (
                      <span className="flex items-center gap-1 text-xs text-black/40">
                        <MessageCircle className="h-3 w-3" />
                        @{member.telegram_username}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {members.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto border-4 border-black bg-white flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-black/20" />
            </div>
            <p className="text-black/40 font-bold">No team members yet</p>
            <p className="text-sm text-black/30 mt-1">Add your first team member above</p>
          </div>
        )}
      </div>

      {/* Member Detail Dialog */}
      <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
        <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-md">
          {selectedMember && (
            <>
              <div className="flex flex-col items-center text-center pt-4">
                <Avatar className="h-24 w-24 border-4 border-black mb-4">
                  <AvatarImage 
                    src={selectedMember.avatar_url || selectedMember.profile_picture_url || undefined} 
                    alt={selectedMember.name || "Member"} 
                  />
                  <AvatarFallback className={`${getRoleColor(selectedMember.role)} text-black text-2xl font-black`}>
                    {getInitials(selectedMember.name)}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-black">{selectedMember.name}</h2>
                {selectedMember.headline && (
                  <p className="text-black/50">{selectedMember.headline}</p>
                )}
                <span className={`flex items-center gap-1 text-sm px-3 py-1 border-2 border-black ${getRoleColor(selectedMember.role)} text-black font-bold uppercase mt-2`}>
                  {getRoleIcon(selectedMember.role)}
                  {selectedMember.role}
                </span>
              </div>
              
              {selectedMember.bio && (
                <div className="mt-4 p-4 bg-white border-2 border-black">
                  <p className="text-sm text-black/70">{selectedMember.bio}</p>
                </div>
              )}

              <div className="space-y-2 mt-4">
                {selectedMember.email && (
                  <a 
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center gap-3 p-3 bg-white border-2 border-black hover:bg-black/5 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-black/50" />
                    <span className="text-sm">{selectedMember.email}</span>
                  </a>
                )}
                {selectedMember.telegram_username && (
                  <a 
                    href={`https://t.me/${selectedMember.telegram_username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white border-2 border-black hover:bg-black/5 transition-colors"
                  >
                    <MessageCircle className="h-5 w-5 text-black/50" />
                    <span className="text-sm">@{selectedMember.telegram_username}</span>
                  </a>
                )}
              </div>

              <p className="text-xs text-black/30 text-center mt-4">
                Joined {new Date(selectedMember.joined_at).toLocaleDateString()}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}