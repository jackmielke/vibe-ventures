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
import { Plus, Mail, MessageCircle, Crown, User, Users, Pencil, X, Check } from "lucide-react";
import { useUserRole } from "@/hooks/use-user-role";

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

// Helper to strip @ from telegram username
const sanitizeTelegramUsername = (value: string) => value.replace(/@/g, "").trim();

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
  const { isAdmin } = useUserRole();
  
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
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    bio: "",
    headline: "",
    telegram_username: "",
    role: "member",
  });
  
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
          telegram_username: sanitizeTelegramUsername(newMember.telegram_username) || null,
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

  const handleStartEdit = () => {
    if (selectedMember) {
      setEditForm({
        name: selectedMember.name || "",
        email: selectedMember.email || "",
        bio: selectedMember.bio || "",
        headline: selectedMember.headline || "",
        telegram_username: selectedMember.telegram_username || "",
        role: selectedMember.role,
      });
      setIsEditing(true);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveEdit = async () => {
    if (!selectedMember) return;
    
    setIsSubmitting(true);
    try {
      // Update user record
      const { error: userError } = await supabase
        .from("users")
        .update({
          name: editForm.name,
          email: editForm.email,
          bio: editForm.bio || null,
          headline: editForm.headline || null,
          telegram_username: sanitizeTelegramUsername(editForm.telegram_username) || null,
        })
        .eq("id", selectedMember.user_id);

      if (userError) throw userError;

      // Update member role if changed
      if (editForm.role !== selectedMember.role) {
        const { error: memberError } = await supabase
          .from("community_members")
          .update({ role: editForm.role })
          .eq("id", selectedMember.id);

        if (memberError) throw memberError;
      }

      toast.success("Member updated!");
      setIsEditing(false);
      setSelectedMember(null);
      fetchMembers();
    } catch (error: any) {
      console.error("Error updating member:", error);
      toast.error(error.message || "Failed to update member");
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
        return "from-amber-500 to-orange-600";
      case "moderator":
        return "from-purple-500 to-pink-600";
      default:
        return "from-cyan-500 to-blue-600";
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
          <Skeleton className="h-8 w-32 bg-white/5" />
          <Skeleton className="h-10 w-10 rounded-xl bg-white/5" />
        </div>
        <div className="grid gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl bg-white/5" />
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
            <h2 className="text-xl font-black text-white uppercase">Team</h2>
            <Select value={selectedCommunity} onValueChange={handleCommunityChange}>
              <SelectTrigger className="w-auto max-w-[200px] bg-white/5 border-white/20 text-white text-sm h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10">
                {VIBE_COMMUNITIES.map((community) => (
                  <SelectItem key={community.id} value={community.id} className="text-white">
                    {community.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-white/50">{members.length} members</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="icon" 
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 hover:opacity-90"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-md">
            <DialogHeader>
              <DialogTitle>Add Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  className="bg-white/5 border-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  className="bg-white/5 border-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="headline">Headline</Label>
                <Input
                  id="headline"
                  placeholder="e.g. Community Lead, Developer"
                  value={newMember.headline}
                  onChange={(e) => setNewMember({ ...newMember, headline: e.target.value })}
                  className="bg-white/5 border-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Short bio..."
                  value={newMember.bio}
                  onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })}
                  className="bg-white/5 border-white/20 resize-none"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telegram">Telegram Username</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">@</span>
                  <Input
                    id="telegram"
                    placeholder="username"
                    value={newMember.telegram_username}
                    onChange={(e) => setNewMember({ ...newMember, telegram_username: sanitizeTelegramUsername(e.target.value) })}
                    className="bg-white/5 border-white/20 pl-8"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={newMember.role}
                  onValueChange={(value) => setNewMember({ ...newMember, role: value })}
                >
                  <SelectTrigger className="bg-white/5 border-white/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10">
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="moderator">Moderator</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleAddMember} 
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90"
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
            className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm"
            onClick={() => setSelectedMember(member)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-white/10">
                  <AvatarImage 
                    src={member.avatar_url || member.profile_picture_url || undefined} 
                    alt={member.name || "Member"} 
                  />
                  <AvatarFallback className={`bg-gradient-to-br ${getRoleColor(member.role)} text-white font-semibold`}>
                    {getInitials(member.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white truncate">
                      {member.name || "Unknown"}
                    </h3>
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${getRoleColor(member.role)} text-white`}>
                      {getRoleIcon(member.role)}
                      {member.role}
                    </span>
                  </div>
                  {member.headline && (
                    <p className="text-sm text-white/50 truncate">{member.headline}</p>
                  )}
                  <div className="flex items-center gap-3 mt-1">
                    {member.email && (
                      <span className="flex items-center gap-1 text-xs text-white/40">
                        <Mail className="h-3 w-3" />
                        <span className="truncate max-w-[150px]">{member.email}</span>
                      </span>
                    )}
                    {member.telegram_username && (
                      <span className="flex items-center gap-1 text-xs text-white/40">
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
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-white/20" />
            </div>
            <p className="text-white/40">No team members yet</p>
            <p className="text-sm text-white/30 mt-1">Add your first team member above</p>
          </div>
        )}
      </div>

      {/* Member Detail Dialog */}
      <Dialog open={!!selectedMember} onOpenChange={(open) => { if (!open) { setSelectedMember(null); setIsEditing(false); } }}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-md">
          {selectedMember && !isEditing && (
            <>
              {isAdmin && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-12 text-white/50 hover:text-white hover:bg-white/10"
                  onClick={handleStartEdit}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              <div className="flex flex-col items-center text-center pt-4">
                <Avatar className="h-24 w-24 border-4 border-white/10 mb-4">
                  <AvatarImage 
                    src={selectedMember.avatar_url || selectedMember.profile_picture_url || undefined} 
                    alt={selectedMember.name || "Member"} 
                  />
                  <AvatarFallback className={`bg-gradient-to-br ${getRoleColor(selectedMember.role)} text-white text-2xl font-semibold`}>
                    {getInitials(selectedMember.name)}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-semibold">{selectedMember.name}</h2>
                {selectedMember.headline && (
                  <p className="text-white/50">{selectedMember.headline}</p>
                )}
                <span className={`flex items-center gap-1 text-sm px-3 py-1 rounded-full bg-gradient-to-r ${getRoleColor(selectedMember.role)} text-white mt-2`}>
                  {getRoleIcon(selectedMember.role)}
                  {selectedMember.role}
                </span>
              </div>
              
              {selectedMember.bio && (
                <div className="mt-4 p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-white/70">{selectedMember.bio}</p>
                </div>
              )}

              <div className="space-y-2 mt-4">
                {selectedMember.email && (
                  <a 
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-white/50" />
                    <span className="text-sm">{selectedMember.email}</span>
                  </a>
                )}
                {selectedMember.telegram_username && (
                  <a 
                    href={`https://t.me/${selectedMember.telegram_username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <MessageCircle className="h-5 w-5 text-white/50" />
                    <span className="text-sm">@{selectedMember.telegram_username}</span>
                  </a>
                )}
              </div>

              <p className="text-xs text-white/30 text-center mt-4">
                Joined {new Date(selectedMember.joined_at).toLocaleDateString()}
              </p>
            </>
          )}
          
          {selectedMember && isEditing && (
            <>
              <DialogHeader>
                <DialogTitle>Edit Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="bg-white/5 border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="bg-white/5 border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-headline">Headline</Label>
                  <Input
                    id="edit-headline"
                    value={editForm.headline}
                    onChange={(e) => setEditForm({ ...editForm, headline: e.target.value })}
                    className="bg-white/5 border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-bio">Bio</Label>
                  <Textarea
                    id="edit-bio"
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    className="bg-white/5 border-white/20 resize-none"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-telegram">Telegram Username</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">@</span>
                    <Input
                      id="edit-telegram"
                      placeholder="username"
                      value={editForm.telegram_username}
                      onChange={(e) => setEditForm({ ...editForm, telegram_username: sanitizeTelegramUsername(e.target.value) })}
                      className="bg-white/5 border-white/20 pl-8"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-role">Role</Label>
                  <Select
                    value={editForm.role}
                    onValueChange={(value) => setEditForm({ ...editForm, role: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-white/10">
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="moderator">Moderator</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    onClick={handleCancelEdit}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                    disabled={isSubmitting}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveEdit}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90"
                    disabled={isSubmitting}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    {isSubmitting ? "Saving..." : "Save"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}