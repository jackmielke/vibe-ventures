import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { AdminRoleManager } from "@/components/AdminRoleManager";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Edit2, Check, X, LogOut } from "lucide-react";
import { Session } from "@supabase/supabase-js";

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
      className="flex items-center gap-2 p-2 border rounded bg-card text-card-foreground"
    >
      <div {...attributes} {...listeners} className="cursor-move">
        <GripVertical className="h-4 w-4 text-gray-400" />
      </div>
      
      {isEditing ? (
        <>
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1"
          />
          <Button size="sm" onClick={handleSave}>
            <Check className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel}>
            <X className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <>
          <span className="flex-1">{experience}</span>
          <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="destructive" onClick={() => onRemove(index)}>
            Remove
          </Button>
        </>
      )}
    </div>
  );
};

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [session, setSession] = useState<Session | null>(null);
  const [password, setPassword] = useState<string>("");
  const [applications, setApplications] = useState<any[]>([]);
  const [sponsors, setSponsors] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<string[]>([]);
  const [newExperience, setNewExperience] = useState("");
  const [communitySettings, setCommunitySettings] = useState<any>({});
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (!session) {
          setIsAuthenticated(false);
          localStorage.removeItem('admin_authenticated');
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      
      // Check if already authenticated with secret password
      const savedAuth = localStorage.getItem('admin_authenticated');
      if (savedAuth === 'true' && session) {
        checkAdminAccess(session);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminAccess = async (userSession: Session) => {
    try {
      // Check if user has admin role
      const { data: userRole } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userSession.user.id)
        .eq('role', 'admin')
        .single();

      // Count total admins to allow first admin creation
      const { count: adminCount } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'admin');

      if (userRole || adminCount === 0) {
        // If no admins exist, automatically make this user an admin
        if (adminCount === 0) {
          await makeFirstAdmin(userSession);
        }
        
        setIsAuthenticated(true);
        localStorage.setItem('admin_authenticated', 'true');
        loadData();
        toast({
          title: "Welcome to Admin",
          description: adminCount === 0 ? "You are now the first admin!" : "Authentication successful!",
        });
      } else {
        toast({
          title: "Access Denied",
          description: "You don't have admin privileges.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error checking admin access:', error);
      toast({
        title: "Error",
        description: "Failed to verify admin access.",
        variant: "destructive",
      });
    }
  };

  const makeFirstAdmin = async (userSession: Session) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .insert({
          user_id: userSession.user.id,
          role: 'admin'
        });

      if (error) {
        console.error('Error creating first admin:', error);
        throw error;
      }
    } catch (error) {
      console.error('Failed to create first admin:', error);
      toast({
        title: "Warning",
        description: "Failed to create admin role, but access granted.",
        variant: "destructive",
      });
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!session) {
      toast({
        title: "Authentication Required",
        description: "Please log in first.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    if (password === 'vibes') {
      await checkAdminAccess(session);
    } else {
      toast({
        title: "Access Denied",
        description: "Incorrect secret password. Try again.",
        variant: "destructive",
      });
      setPassword("");
    }
  };

  const handleSignOut = async () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    setPassword("");
    await supabase.auth.signOut();
    navigate('/');
  };

  const loadData = async () => {
    try {
      // Load applications
      const { data: apps } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });
      
      setApplications(apps || []);

      // Load sponsors
      const { data: sponsorData } = await supabase
        .from("sponsors")
        .select("*")
        .order("created_at", { ascending: false });
      
      setSponsors(sponsorData || []);

      // Load users
      const { data: userData } = await supabase
        .from("users")
        .select("*")
        .order("created_at", { ascending: false });
      
      setUsers(userData || []);

      // Load community settings (assuming Vibe Code Residency community)
      const { data: community, error } = await supabase
        .from("communities")
        .select("*")
        .eq("name", "Vibe Code Residency")
        .single();
      
      if (error) {
        console.error("Error loading community:", error);
        throw error;
      }
      
      if (community) {
        console.log("Loaded community:", community);
        setCommunitySettings(community);
        
        // Load experiences from the community
        if (community.experiences && community.experiences.length > 0) {
          console.log("Setting experiences:", community.experiences);
          setExperiences(community.experiences);
        }
      } else {
        // Community doesn't exist, show a message
        console.error("Community not found");
        toast({
          title: "Warning",
          description: "Vibe Code Residency community not found in database",
          variant: "destructive",
        });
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
      console.log("Attempting to update community settings:", communitySettings);
      
      const { data, error } = await supabase
        .from("communities")
        .update({
          agent_name: communitySettings.agent_name,
          agent_instructions: communitySettings.agent_instructions,
          agent_avatar_url: communitySettings.agent_avatar_url,
          agent_intro_message: communitySettings.agent_intro_message,
          agent_suggested_messages: communitySettings.agent_suggested_messages,
        })
        .eq("name", "Vibe Code Residency")
        .select();

      console.log("Update result - data:", data);
      console.log("Update result - error:", error);

      if (error) {
        console.error("Update error details:", error);
        throw error;
      }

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
        .update({
          experiences: experiences
        })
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
    console.log("Adding experience:", newExperience);
    if (newExperience.trim()) {
      const updatedExperiences = [...experiences, newExperience.trim()];
      console.log("Updated experiences array:", updatedExperiences);
      setExperiences(updatedExperiences);
      setNewExperience("");
      
      // Auto-save to database
      try {
        console.log("Attempting to save to database...");
        const { error } = await supabase
          .from("communities")
          .update({
            experiences: updatedExperiences
          })
          .eq("name", "Vibe Code Residency");

        if (error) {
          console.error("Database error:", error);
          throw error;
        }

        console.log("Successfully saved to database");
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
        // Revert the local state on error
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Access Admin
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="sponsors">Sponsors</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="experiences">Experiences</TabsTrigger>
            <TabsTrigger value="community">Community Settings</TabsTrigger>
            <TabsTrigger value="roles">Role Management</TabsTrigger>
          </TabsList>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>Applications ({applications.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((app) => (
                    <Card key={app.id} className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold">{app.full_name}</h3>
                          <Badge variant="secondary">
                            {new Date(app.created_at).toLocaleDateString()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{app.email}</p>
                        <div>
                          <strong>Excited to build:</strong>
                          <p className="text-sm mt-1">{app.excited_to_build}</p>
                        </div>
                        <div>
                          <strong>Contribution:</strong>
                          <p className="text-sm mt-1">{app.contribution}</p>
                        </div>
                        <div>
                          <strong>Seeking experiences:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {app.seeking_experiences?.map((exp: string, i: number) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {exp}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        {app.anything_else && (
                          <div>
                            <strong>Anything else:</strong>
                            <p className="text-sm mt-1">{app.anything_else}</p>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sponsors">
            <Card>
              <CardHeader>
                <CardTitle>Sponsor Applications ({sponsors.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sponsors.map((sponsor) => (
                    <Card key={sponsor.id} className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold">{sponsor.company_name}</h3>
                          <Badge variant="secondary">
                            {new Date(sponsor.created_at).toLocaleDateString()}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div>
                            <strong>Contact:</strong> {sponsor.contact_name}
                          </div>
                          <div>
                            <strong>Email:</strong> {sponsor.email}
                          </div>
                          {sponsor.phone && (
                            <div>
                              <strong>Phone:</strong> {sponsor.phone}
                            </div>
                          )}
                          {sponsor.sponsorship_level && (
                            <div>
                              <strong>Level:</strong> {sponsor.sponsorship_level}
                            </div>
                          )}
                        </div>
                        {sponsor.message && (
                          <div>
                            <strong>Message:</strong>
                            <p className="text-sm mt-1">{sponsor.message}</p>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                  {sponsors.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      No sponsor applications yet.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Users ({users.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <Card key={user.id} className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold">{user.name || 'No name provided'}</h3>
                          <Badge variant="secondary">
                            {new Date(user.created_at).toLocaleDateString()}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div>
                            <strong>Email:</strong> {user.email || 'No email provided'}
                          </div>
                          <div>
                            <strong>Username:</strong> {user.username || 'Not set'}
                          </div>
                          <div>
                            <strong>Auth User ID:</strong> {user.auth_user_id || 'N/A'}
                          </div>
                          {user.bio && (
                            <div className="md:col-span-2">
                              <strong>Bio:</strong> {user.bio}
                            </div>
                          )}
                          {user.telegram_username && (
                            <div>
                              <strong>Telegram:</strong> @{user.telegram_username}
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                  {users.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      No users found.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Experience Popularity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(() => {
                      // Count experiences from applications
                      const experienceCounts: { [key: string]: number } = {};
                      applications.forEach(app => {
                        app.seeking_experiences?.forEach((exp: string) => {
                          experienceCounts[exp] = (experienceCounts[exp] || 0) + 1;
                        });
                      });
                      
                      // Sort by popularity
                      const sortedExperiences = Object.entries(experienceCounts)
                        .sort(([,a], [,b]) => b - a);
                      
                      return sortedExperiences.map(([experience, count]) => (
                        <div key={experience} className="flex justify-between items-center p-3 border rounded">
                          <span className="font-medium">{experience}</span>
                          <Badge variant="secondary">{count} applicant{count !== 1 ? 's' : ''}</Badge>
                        </div>
                      ));
                    })()}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Application Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 border rounded">
                      <div className="text-2xl font-bold text-primary">{applications.length}</div>
                      <div className="text-sm text-muted-foreground">Total Applications</div>
                    </div>
                    <div className="text-center p-4 border rounded">
                      <div className="text-2xl font-bold text-primary">{sponsors.length}</div>
                      <div className="text-sm text-muted-foreground">Sponsor Applications</div>
                    </div>
                    <div className="text-center p-4 border rounded">
                      <div className="text-2xl font-bold text-primary">
                        {applications.reduce((acc, app) => acc + (app.seeking_experiences?.length || 0), 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Experience Selections</div>
                    </div>
                    <div className="text-center p-4 border rounded">
                      <div className="text-2xl font-bold text-primary">
                        {Math.round(applications.reduce((acc, app) => acc + (app.seeking_experiences?.length || 0), 0) / applications.length || 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg. Experiences per Applicant</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="experiences">
            <Card>
              <CardHeader>
                <CardTitle>Manage Experiences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add new experience"
                    value={newExperience}
                    onChange={(e) => setNewExperience(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addExperience()}
                  />
                  <Button onClick={addExperience}>Add</Button>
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

                <Button onClick={updateExperiences} className="w-full">
                  Save Experiences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community">
            <Card>
              <CardHeader>
                <CardTitle>Community & Agent Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Agent Name</label>
                  <Input
                    value={communitySettings.agent_name || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_name: e.target.value
                    })}
                    placeholder="Community Assistant"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Agent Instructions</label>
                  <Textarea
                    value={communitySettings.agent_instructions || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_instructions: e.target.value
                    })}
                    placeholder="You are a helpful community assistant..."
                    className="min-h-[120px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Agent Avatar URL</label>
                  <Input
                    value={communitySettings.agent_avatar_url || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_avatar_url: e.target.value
                    })}
                    placeholder="https://example.com/avatar.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Agent Intro Message</label>
                  <Textarea
                    value={communitySettings.agent_intro_message || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_intro_message: e.target.value
                    })}
                    placeholder="Welcome to our community! How can I help you today?"
                    className="min-h-[80px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Agent Suggested Messages</label>
                  <Textarea
                    value={communitySettings.agent_suggested_messages?.join('\n') || ""}
                    onChange={(e) => setCommunitySettings({
                      ...communitySettings,
                      agent_suggested_messages: e.target.value.split('\n').filter(msg => msg.trim())
                    })}
                    placeholder="How can I get involved?&#10;What events are coming up?&#10;Tell me about the community"
                    className="min-h-[80px]"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter each suggested message on a new line
                  </p>
                </div>

                <Button onClick={updateCommunitySettings}>
                  Save Community Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles">
            <Card>
              <CardHeader>
                <CardTitle>Role Management</CardTitle>
              </CardHeader>
              <CardContent>
                <AdminRoleManager />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;