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

const Admin = () => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<string[]>([]);
  const [newExperience, setNewExperience] = useState("");
  const [communitySettings, setCommunitySettings] = useState<any>({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = () => {
    if (password === "code") {
      setIsAuthenticated(true);
      loadData();
    } else {
      toast({
        title: "Access Denied",
        description: "Incorrect password",
        variant: "destructive",
      });
    }
  };

  const loadData = async () => {
    try {
      // Load applications
      const { data: apps } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });
      
      setApplications(apps || []);

      // Load community settings (assuming Vibe Code Residency community)
      const { data: community } = await supabase
        .from("communities")
        .select("*")
        .eq("name", "Vibe Code Residency")
        .single();
      
      setCommunitySettings(community || {});

      // Set current experiences from the component
      const currentExperiences = [
        "Build a native app",
        "Build a VR game/experience", 
        "Vibe launch a token for my projects",
        "Create content of what we're doing",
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
        "Learn to cook traditional Argentine food",
        "Creative writing",
        "Learn/play music",
        "Live healthy",
        "Build a hardware project",
        "Practice meditation in nature",
        "Build an art installation"
      ];
      setExperiences(currentExperiences);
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

  const addExperience = () => {
    if (newExperience.trim()) {
      setExperiences([...experiences, newExperience.trim()]);
      setNewExperience("");
      toast({
        title: "Experience Added",
        description: "Don't forget to update the form component code",
      });
    }
  };

  const removeExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
    toast({
      title: "Experience Removed",
      description: "Don't forget to update the form component code",
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            />
            <Button onClick={handleLogin} className="w-full">
              Login
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate("/")} 
              className="w-full"
            >
              Back to Home
            </Button>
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
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="experiences">Experiences</TabsTrigger>
            <TabsTrigger value="community">Community Settings</TabsTrigger>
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
                
                <div className="space-y-2">
                  {experiences.map((exp, index) => (
                    <div key={index} className="flex justify-between items-center p-2 border rounded">
                      <span>{exp}</span>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => removeExperience(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mt-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Changes here only preview the list. To actually update the form, 
                    you'll need to update the code in ApplicationForm.tsx with the new experiences list.
                  </p>
                </div>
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

                <Button onClick={updateCommunitySettings}>
                  Save Community Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;