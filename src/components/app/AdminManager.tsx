import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { AdminRoleManager } from "@/components/AdminRoleManager";
import { ImageUpload } from "@/components/ui/image-upload";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Edit2, Check, X } from "lucide-react";

const SortableExperienceItem = ({ experience, index, onEdit, onRemove }: { 
  experience: string; 
  index: number; 
  onEdit: (index: number, newValue: string) => void;
  onRemove: (index: number) => void;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(experience);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: `experience-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSave = () => {
    onEdit(index, editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(experience);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 p-3 border-2 border-white/20 bg-white/5 text-white"
    >
      <div {...attributes} {...listeners} className="cursor-move">
        <GripVertical className="h-4 w-4 text-white/50" />
      </div>
      
      {isEditing ? (
        <>
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1 bg-white/10 border-white/20 text-white"
          />
          <Button size="sm" onClick={handleSave} className="bg-cyan-500 hover:bg-cyan-600">
            <Check className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} className="border-white/20 text-white hover:bg-white/10">
            <X className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <>
          <span className="flex-1">{experience}</span>
          <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="border-white/20 text-white hover:bg-white/10">
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => onRemove(index)} className="border-red-500/50 text-red-400 hover:bg-red-500/10">
            Remove
          </Button>
        </>
      )}
    </div>
  );
};

export function AdminManager() {
  const [sponsors, setSponsors] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<string[]>([]);
  const [newExperience, setNewExperience] = useState("");
  const [communitySettings, setCommunitySettings] = useState<any>({});
  const { toast } = useToast();
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load sponsors
      const { data: sponsorData } = await supabase
        .from("sponsors")
        .select("*")
        .order("created_at", { ascending: false });
      
      setSponsors(sponsorData || []);

      // Load community settings
      const { data: communities } = await supabase
        .from("communities")
        .select("*")
        .eq("name", "Vibe Code Residency")
        .limit(1);
      
      const community = communities && communities.length > 0 ? communities[0] : null;
      
      if (community) {
        setCommunitySettings(community);
        if (community.experiences && community.experiences.length > 0) {
          setExperiences(community.experiences);
        }
      }
    } catch (error) {
      console.error("Error loading data:", error);
      toast({
        title: "Error",
        description: "Failed to load admin data",
        variant: "destructive",
      });
    }
  };

  const updateCommunitySettings = async () => {
    try {
      const { error } = await supabase
        .from("communities")
        .update({
          agent_name: communitySettings.agent_name,
          agent_instructions: communitySettings.agent_instructions,
          agent_avatar_url: communitySettings.agent_avatar_url,
          agent_intro_message: communitySettings.agent_intro_message,
          agent_suggested_messages: communitySettings.agent_suggested_messages,
          cover_image_url: communitySettings.cover_image_url,
        })
        .eq("name", "Vibe Code Residency");

      if (error) throw error;

      toast({
        title: "Success",
        description: "Community settings updated",
      });
    } catch (error) {
      console.error("Error updating community:", error);
      toast({
        title: "Error",
        description: "Failed to update community settings",
        variant: "destructive",
      });
    }
  };

  const updateExperiences = async () => {
    try {
      const { error } = await supabase
        .from("communities")
        .update({ experiences })
        .eq("name", "Vibe Code Residency");

      if (error) throw error;

      toast({
        title: "Success",
        description: "Experiences updated successfully",
      });
    } catch (error) {
      console.error("Error updating experiences:", error);
      toast({
        title: "Error",
        description: "Failed to update experiences",
        variant: "destructive",
      });
    }
  };

  const addExperience = async () => {
    if (newExperience.trim()) {
      const updatedExperiences = [...experiences, newExperience.trim()];
      setExperiences(updatedExperiences);
      setNewExperience("");
      
      try {
        const { error } = await supabase
          .from("communities")
          .update({ experiences: updatedExperiences })
          .eq("name", "Vibe Code Residency");

        if (error) throw error;

        toast({
          title: "Success",
          description: "Experience added successfully",
        });
      } catch (error) {
        console.error("Error adding experience:", error);
        toast({
          title: "Error",
          description: "Failed to add experience",
          variant: "destructive",
        });
        setExperiences(experiences);
      }
    }
  };

  const removeExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const editExperience = (index: number, newValue: string) => {
    const updatedExperiences = [...experiences];
    updatedExperiences[index] = newValue;
    setExperiences(updatedExperiences);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = experiences.findIndex((_, index) => `experience-${index}` === active.id);
      const newIndex = experiences.findIndex((_, index) => `experience-${index}` === over.id);
      setExperiences(arrayMove(experiences, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 border-4 border-white bg-white/5 flex items-center justify-center">
          <span className="text-2xl">🛡️</span>
        </div>
        <h1 className="text-2xl font-black text-white uppercase">Admin</h1>
      </div>

      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList className="bg-white/5 border-2 border-white/10 p-1">
          <TabsTrigger value="roles" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Roles
          </TabsTrigger>
          <TabsTrigger value="community" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Community
          </TabsTrigger>
          <TabsTrigger value="experiences" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Experiences
          </TabsTrigger>
          <TabsTrigger value="sponsors" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Sponsors
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          <Card className="bg-white/5 border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Role Management</CardTitle>
            </CardHeader>
            <CardContent>
              <AdminRoleManager />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community">
          <div className="space-y-6">
            <Card className="bg-white/5 border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Community Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">Agent Name</label>
                    <Input
                      value={communitySettings.agent_name || ""}
                      onChange={(e) => setCommunitySettings({
                        ...communitySettings,
                        agent_name: e.target.value
                      })}
                      placeholder="Vibe Assistant"
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">Agent Avatar</label>
                    <ImageUpload
                      value={communitySettings.agent_avatar_url || ""}
                      onChange={(url) => setCommunitySettings({
                        ...communitySettings,
                        agent_avatar_url: url
                      })}
                      aspectRatio={1}
                      maxWidth={200}
                      maxHeight={200}
                      placeholder="Upload avatar"
                      bucket="avatars"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-white/70">Community Banner</label>
                  <ImageUpload
                    value={communitySettings.cover_image_url || ""}
                    onChange={(url) => setCommunitySettings({
                      ...communitySettings,
                      cover_image_url: url
                    })}
                    aspectRatio={2}
                    maxWidth={800}
                    maxHeight={400}
                    placeholder="Upload banner (2:1 aspect ratio)"
                    bucket="avatars"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-white/70">Agent Instructions</label>
                  <Textarea
                    value={communitySettings.agent_instructions || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_instructions: e.target.value
                    })}
                    placeholder="You are a helpful community assistant..."
                    className="min-h-[120px] bg-white/10 border-white/20 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-white/70">Welcome Message</label>
                  <Textarea
                    value={communitySettings.agent_intro_message || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_intro_message: e.target.value
                    })}
                    placeholder="Welcome! How can I help you today?"
                    className="min-h-[80px] bg-white/10 border-white/20 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-white/70">Suggested Messages</label>
                  <Textarea
                    value={communitySettings.agent_suggested_messages?.join('\n') || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_suggested_messages: e.target.value.split('\n').filter((msg: string) => msg.trim())
                    })}
                    placeholder="How can I get involved?&#10;What events are coming up?"
                    className="min-h-[80px] bg-white/10 border-white/20 text-white"
                  />
                  <p className="text-xs text-white/50 mt-1">One message per line</p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={updateCommunitySettings} className="flex-1 bg-cyan-500 hover:bg-cyan-600">
                    Save Settings
                  </Button>
                  <Button variant="outline" onClick={loadData} className="border-white/20 text-white hover:bg-white/10">
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="experiences">
          <Card className="bg-white/5 border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Manage Experiences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add new experience"
                  value={newExperience}
                  onChange={(e) => setNewExperience(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addExperience()}
                  className="bg-white/10 border-white/20 text-white"
                />
                <Button onClick={addExperience} className="bg-cyan-500 hover:bg-cyan-600">Add</Button>
              </div>
              
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={experiences.map((_, index) => `experience-${index}`)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2">
                    {experiences.map((exp, index) => (
                      <SortableExperienceItem
                        key={index}
                        experience={exp}
                        index={index}
                        onEdit={editExperience}
                        onRemove={removeExperience}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>

              <Button onClick={updateExperiences} className="w-full bg-cyan-500 hover:bg-cyan-600">
                Save Experiences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sponsors">
          <Card className="bg-white/5 border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Sponsors ({sponsors.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sponsors.map((sponsor) => (
                  <Card key={sponsor.id} className="p-4 bg-white/5 border-white/10">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-white">{sponsor.company_name}</h3>
                        <Badge variant="secondary" className="bg-white/10 text-white/70">
                          {new Date(sponsor.created_at).toLocaleDateString()}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-white/70">
                        <div><strong>Contact:</strong> {sponsor.contact_name}</div>
                        <div><strong>Email:</strong> {sponsor.email}</div>
                        {sponsor.phone && <div><strong>Phone:</strong> {sponsor.phone}</div>}
                        {sponsor.sponsorship_level && <div><strong>Level:</strong> {sponsor.sponsorship_level}</div>}
                      </div>
                      {sponsor.message && (
                        <div className="text-sm text-white/70">
                          <strong>Message:</strong>
                          <p className="mt-1">{sponsor.message}</p>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
                {sponsors.length === 0 && (
                  <p className="text-center text-white/50 py-8">No sponsor applications yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
