import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { AdminRoleManager } from "@/components/AdminRoleManager";
import ExperimentalChat from "@/components/ExperimentalChat";
import ApplicationChat from "@/components/ApplicationChat";
import { ImageUpload } from "@/components/ui/image-upload";
import { LoginDialog } from "@/components/ui/login-dialog";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  GripVertical, 
  Edit2, 
  Check, 
  X, 
  LogOut, 
  Menu, 
  Home, 
  Users, 
  FileText, 
  BarChart3, 
  Target, 
  Settings, 
  Shield, 
  MessageSquare,
  Filter,
  FilterX
} from "lucide-react";
import { Session } from "@supabase/supabase-js";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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
  const [session, setSession] = useState<Session | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState<boolean>(false);
  const [applications, setApplications] = useState<any[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<any[]>([]);
  const [sponsors, setSponsors] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<string[]>([]);
  const [newExperience, setNewExperience] = useState("");
  const [communitySettings, setCommunitySettings] = useState<any>({});
  const [activeTab, setActiveTab] = useState("applications");
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState({
    confirmationStatus: 'all',
    paymentMethod: 'all',
    housingOption: 'all',
    acceptInvitation: 'all',
    mediaRelease: 'all',
    cancellationPolicy: 'all',
    edgeCityTicket: 'all',
    wantHouseAccommodation: 'all',
    planningDevConnect: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  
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
        if (session) {
          // Automatically load data when user signs in
          setTimeout(() => {
            loadData();
          }, 0);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        checkAdminAccess(session);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminAccess = async (userSession: Session) => {
    try {
      console.log('Current user session:', userSession.user);
      console.log('User email:', userSession.user.email);
      console.log('User auth ID:', userSession.user.id);
      
      // First, get the internal user ID
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', userSession.user.id)
        .single();

      console.log('Internal user data:', userData);

      if (!userData) {
        console.error('No user profile found for auth ID:', userSession.user.id);
        toast({
          title: "Error",
          description: "User profile not found. Please contact support.",
          variant: "destructive",
        });
        return;
      }

      const internalUserId = userData.id;
      console.log('Internal user ID:', internalUserId);

      // Check if user has admin role using internal user ID
      const { data: userRole, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', internalUserId)
        .eq('role', 'admin')
        .single();

      console.log('User role query result:', userRole, 'Error:', roleError);

      // Count total admins to allow first admin creation
      const { count: adminCount } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'admin');

      console.log('Total admin count:', adminCount);

      if (userRole || adminCount === 0) {
        // If no admins exist, automatically make this user an admin
        if (adminCount === 0) {
          console.log('No admins exist, making first admin');
          await makeFirstAdmin(internalUserId);
        }
        
        console.log('Loading admin data...');
        loadData();
        toast({
          title: "Welcome to Admin",
          description: adminCount === 0 ? "You are now the first admin!" : "Authentication successful!",
        });
      } else {
        console.log('Access denied - user is not admin');
        // Still load data so users can see what's available
        loadData();
        toast({
          title: "Limited Access",
          description: "Showing read-only view. Contact an admin for full access.",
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

  const makeFirstAdmin = async (internalUserId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .insert({
          user_id: internalUserId,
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

  const handleSignOut = async () => {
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
      setFilteredApplications(apps || []);

      // Load sponsors
      const { data: sponsorData } = await supabase
        .from("sponsors")
        .select("*")
        .order("created_at", { ascending: false });
      
      setSponsors(sponsorData || []);

      // Load users
      console.log('Loading users...');
      const { data: userData, error: usersError } = await supabase
        .from("users")
        .select("*")
        .order("created_at", { ascending: false });
      
      console.log('Users data:', userData);
      console.log('Users error:', usersError);
      setUsers(userData || []);
      console.log('Users state set to:', userData || []);

      // Load community settings (get the first Vibe Code Residency community if multiple exist)
      const { data: communities, error } = await supabase
        .from("communities")
        .select("*")
        .eq("name", "Vibe Code Residency")
        .limit(1);
      
      if (error) {
        console.error("Error loading community:", error);
        throw error;
      }
      const community = communities && communities.length > 0 ? communities[0] : null;
      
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
          cover_image_url: communitySettings.cover_image_url,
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

  // Filter applications based on current filters
  const applyFilters = () => {
    let filtered = [...applications];

    if (filters.confirmationStatus !== 'all') {
      filtered = filtered.filter(app => app.confirmation_status === filters.confirmationStatus);
    }

    if (filters.paymentMethod !== 'all') {
      filtered = filtered.filter(app => app.payment_method === filters.paymentMethod);
    }

    if (filters.housingOption !== 'all') {
      filtered = filtered.filter(app => app.housing_option === filters.housingOption);
    }

    if (filters.acceptInvitation !== 'all') {
      const value = filters.acceptInvitation === 'true';
      filtered = filtered.filter(app => app.accept_invitation === value);
    }

    if (filters.mediaRelease !== 'all') {
      const value = filters.mediaRelease === 'true';
      filtered = filtered.filter(app => app.media_release === value);
    }

    if (filters.cancellationPolicy !== 'all') {
      const value = filters.cancellationPolicy === 'true';
      filtered = filtered.filter(app => app.cancellation_policy === value);
    }

    if (filters.edgeCityTicket !== 'all') {
      const value = filters.edgeCityTicket === 'true';
      filtered = filtered.filter(app => app.edge_city_ticket === value);
    }

    if (filters.wantHouseAccommodation !== 'all') {
      const value = filters.wantHouseAccommodation === 'true';
      filtered = filtered.filter(app => app.want_house_accommodation === value);
    }

    if (filters.planningDevConnect !== 'all') {
      const value = filters.planningDevConnect === 'true';
      filtered = filtered.filter(app => app.planning_dev_connect === value);
    }

    setFilteredApplications(filtered);
  };

  // Apply filters whenever filters or applications change
  useEffect(() => {
    applyFilters();
  }, [filters, applications]);

  const resetFilters = () => {
    setFilters({
      confirmationStatus: 'all',
      paymentMethod: 'all',
      housingOption: 'all',
      acceptInvitation: 'all',
      mediaRelease: 'all',
      cancellationPolicy: 'all',
      edgeCityTicket: 'all',
      wantHouseAccommodation: 'all',
      planningDevConnect: 'all'
    });
  };

  // Get unique values for filter options
  const getUniqueValues = (field: string) => {
    const values = applications
      .map(app => app[field])
      .filter(value => value && value !== '')
      .filter((value, index, arr) => arr.indexOf(value) === index);
    return values.sort();
  };

  // Check if user has admin access
  const hasAdminAccess = async (userSession: Session | null): Promise<boolean> => {
    if (!userSession) return false;
    
    try {
      const { data: userRole } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userSession.user.id)
        .eq('role', 'admin')
        .single();

      const { count: adminCount } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'admin');

      return userRole !== null || adminCount === 0;
    } catch (error) {
      console.error('Error checking admin access:', error);
      return false;
    }
  };

  // Show login dialog if not authenticated
  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Access Required</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center mb-4">Please sign in to access the admin panel.</p>
            <Button onClick={() => setShowLoginDialog(true)} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
        <LoginDialog 
          open={showLoginDialog} 
          onOpenChange={setShowLoginDialog}
          redirectTo="/admin"
        />
      </div>
    );
  }

  const navigationItems = [
    { id: "applications", label: "Applications", icon: FileText },
    { id: "sponsors", label: "Sponsors", icon: Target },
    { id: "users", label: "Users", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "experiences", label: "Experiences", icon: Target },
    { id: "community", label: "Community Settings", icon: Settings },
    { id: "roles", label: "Role Management", icon: Shield },
    { id: "chat", label: "AI Chat (Experimental)", icon: MessageSquare },
  ];

  const NavigationContent = () => (
    <div className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
            className="w-full justify-start hover:bg-transparent hover:text-primary"
            onClick={() => {
              setActiveTab(item.id);
              setIsNavOpen(false);
            }}
          >
            <Icon className="h-4 w-4 mr-2" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="flex">
        {/* Desktop Navigation */}
        {!isMobile && (
          <div className="w-64 border-r bg-card/50 backdrop-blur-sm p-4">
            <div className="mb-8">
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <NavigationContent />
            <div className="mt-8 space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/")}>
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-4">
          {/* Mobile Header */}
          {isMobile && (
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <div className="flex gap-2">
                <Sheet open={isNavOpen} onOpenChange={setIsNavOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Menu className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-64">
                    <div className="mt-8">
                      <NavigationContent />
                      <div className="mt-8 space-y-2">
                        <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/")}>
                          <Home className="h-4 w-4 mr-2" />
                          Back to Home
                        </Button>
                        <Button variant="outline" className="w-full justify-start" onClick={handleSignOut}>
                          <LogOut className="h-4 w-4 mr-2" />
                          Sign Out
                        </Button>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="space-y-6">

          {activeTab === "applications" && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Applications ({filteredApplications.length} of {applications.length})</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowFilters(!showFilters)}
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={resetFilters}
                    >
                      <FilterX className="h-4 w-4 mr-2" />
                      Clear
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {showFilters && (
                  <Card className="mb-6 p-4 bg-muted/30">
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Confirmation Status</label>
                        <Select 
                          value={filters.confirmationStatus} 
                          onValueChange={(value) => setFilters({...filters, confirmationStatus: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Payment Method</label>
                        <Select 
                          value={filters.paymentMethod} 
                          onValueChange={(value) => setFilters({...filters, paymentMethod: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Methods</SelectItem>
                            {getUniqueValues('payment_method').map(method => (
                              <SelectItem key={method} value={method}>{method}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Housing Option</label>
                        <Select 
                          value={filters.housingOption} 
                          onValueChange={(value) => setFilters({...filters, housingOption: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Housing</SelectItem>
                            {getUniqueValues('housing_option').map(option => (
                              <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Accepted Invitation</label>
                        <Select 
                          value={filters.acceptInvitation} 
                          onValueChange={(value) => setFilters({...filters, acceptInvitation: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Media Release</label>
                        <Select 
                          value={filters.mediaRelease} 
                          onValueChange={(value) => setFilters({...filters, mediaRelease: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="true">Signed</SelectItem>
                            <SelectItem value="false">Not Signed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Cancellation Policy</label>
                        <Select 
                          value={filters.cancellationPolicy} 
                          onValueChange={(value) => setFilters({...filters, cancellationPolicy: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="true">Agreed</SelectItem>
                            <SelectItem value="false">Not Agreed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Edge City Ticket</label>
                        <Select 
                          value={filters.edgeCityTicket} 
                          onValueChange={(value) => setFilters({...filters, edgeCityTicket: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="true">Has Ticket</SelectItem>
                            <SelectItem value="false">No Ticket</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Wants House</label>
                        <Select 
                          value={filters.wantHouseAccommodation} 
                          onValueChange={(value) => setFilters({...filters, wantHouseAccommodation: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </Card>
                )}
                
                <div className="space-y-4 overflow-x-auto">
                  {filteredApplications.map((app) => (
                    <Card key={app.id} className="p-4 min-w-[300px]">
                      <div className="space-y-2">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                          <h3 className="font-semibold break-words">{app.full_name}</h3>
                          <Badge variant="secondary" className="w-fit">
                            {new Date(app.created_at).toLocaleDateString()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground break-words">{app.email}</p>
                        
                        {/* Status and payment information */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-3 p-3 bg-muted/50 rounded-lg">
                          <div className="space-y-2">
                            <div>
                              <strong className="text-xs text-muted-foreground uppercase">Confirmation Status</strong>
                              <Badge variant={app.confirmation_status === 'confirmed' ? 'default' : 'secondary'} className="ml-2">
                                {app.confirmation_status}
                              </Badge>
                            </div>
                            {app.payment_method && (
                              <div>
                                <strong className="text-xs text-muted-foreground uppercase">Payment Method</strong>
                                <p className="text-sm">{app.payment_method}</p>
                              </div>
                            )}
                            {app.housing_option && (
                              <div>
                                <strong className="text-xs text-muted-foreground uppercase">Housing</strong>
                                <p className="text-sm">{app.housing_option}</p>
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.accept_invitation ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Accepted invitation</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.media_release ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Media release signed</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.cancellation_policy ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Cancellation policy agreed</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.edge_city_ticket ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Has Edge City ticket</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.want_house_accommodation ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Wants house accommodation</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-sm ${app.planning_dev_connect ? 'bg-primary' : 'bg-muted border'}`} />
                              <span className="text-sm">Planning DevConnect</span>
                            </div>
                            {app.confirmed_at && (
                              <div>
                                <strong className="text-xs text-muted-foreground uppercase">Confirmed At</strong>
                                <p className="text-sm">{new Date(app.confirmed_at).toLocaleDateString()}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <strong>Excited to build:</strong>
                          <p className="text-sm mt-1 whitespace-pre-wrap">{app.excited_to_build}</p>
                        </div>
                        <div>
                          <strong>Contribution:</strong>
                          <p className="text-sm mt-1 whitespace-pre-wrap">{app.contribution}</p>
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
                            <p className="text-sm mt-1 whitespace-pre-wrap">{app.anything_else}</p>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "sponsors" && (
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
          )}

          {activeTab === "users" && (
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
          )}

          {activeTab === "analytics" && (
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
                        <div 
                          key={experience} 
                          className="flex justify-between items-center p-3 border rounded cursor-pointer hover:bg-accent/50 transition-colors"
                          onClick={() => {
                            setSelectedExperience(experience);
                            setShowExperienceModal(true);
                          }}
                        >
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
          )}

          {activeTab === "experiences" && (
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
          )}

          {activeTab === "community" && (
            <div className="grid gap-6">
              {/* Community Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Vibe Code Residency Settings</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Configure your community details and AI agent settings
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Community Info */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Community Name</label>
                      <Input
                        value={communitySettings.name || ""}
                        onChange={(e) => setCommunitySettings({
                          ...communitySettings,
                          name: e.target.value
                        })}
                        placeholder="Vibe Code Residency"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Privacy Level</label>
                      <select
                        className="w-full p-2 border rounded-md bg-background"
                        value={communitySettings.privacy_level || "private"}
                        onChange={(e) => setCommunitySettings({
                          ...communitySettings,
                          privacy_level: e.target.value
                        })}
                      >
                        <option value="private">Private</option>
                        <option value="public">Public</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Community Description</label>
                    <Textarea
                      value={communitySettings.description || ""}
                      onChange={(e) => setCommunitySettings({
                        ...communitySettings,
                        description: e.target.value
                      })}
                      placeholder="Describe your community..."
                      className="min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* AI Agent Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>AI Agent Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Customize your community's AI assistant
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Agent Name</label>
                      <Input
                        value={communitySettings.agent_name || ""}
                        onChange={(e) => setCommunitySettings({
                          ...communitySettings,
                          agent_name: e.target.value
                        })}
                        placeholder="Vibe Assistant"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium mb-2">Agent Avatar</label>
                      <ImageUpload
                        value={communitySettings.agent_avatar_url || ""}
                        onChange={(url) => setCommunitySettings({
                          ...communitySettings,
                          agent_avatar_url: url
                        })}
                        aspectRatio={1}
                        maxWidth={200}
                        maxHeight={200}
                        placeholder="Drag and drop avatar or click to upload"
                        bucket="avatars"
                      />
                    </div>
                  </div>
                  
                  {/* Banner Image Upload */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium mb-2">Community Banner</label>
                      <ImageUpload
                        value={communitySettings.cover_image_url || ""}
                        onChange={(url) => setCommunitySettings({
                          ...communitySettings,
                          cover_image_url: url
                        })}
                        aspectRatio={2}
                        maxWidth={800}
                        maxHeight={400}
                        placeholder="Drag and drop banner image or click to upload (2:1 aspect ratio)"
                        bucket="avatars"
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
                      placeholder="You are a helpful community assistant for the Vibe Code Residency..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Welcome Message</label>
                    <Textarea
                      value={communitySettings.agent_intro_message || ""}
                      onChange={(e) => setCommunitySettings({
                        ...communitySettings,
                        agent_intro_message: e.target.value
                      })}
                      placeholder="Welcome to Vibe Code Residency! How can I help you today?"
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Suggested Messages</label>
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

                  <div className="flex gap-2 pt-4">
                    <Button onClick={updateCommunitySettings} className="flex-1">
                      Save Settings
                    </Button>
                    <Button variant="outline" onClick={loadData}>
                      Reset Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "roles" && (
            <Card>
              <CardHeader>
                <CardTitle>Role Management</CardTitle>
              </CardHeader>
              <CardContent>
                <AdminRoleManager />
              </CardContent>
            </Card>
          )}

          {activeTab === "chat" && (
            <div>
              <ApplicationChat />
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Experience Details Modal */}
      <Dialog open={showExperienceModal} onOpenChange={setShowExperienceModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Applicants for: {selectedExperience}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {applications
              .filter(app => app.seeking_experiences?.includes(selectedExperience))
              .map((app) => (
                <Card key={app.id} className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">{app.full_name}</h3>
                      <p className="text-muted-foreground">{app.email}</p>
                      <div className="mt-2 text-sm">
                        <Badge variant="outline">
                          {new Date(app.created_at).toLocaleDateString()}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>All Selected Experiences:</strong>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {app.seeking_experiences?.map((exp: string, i: number) => (
                            <Badge 
                              key={i} 
                              variant={exp === selectedExperience ? "default" : "outline"} 
                              className="text-xs"
                            >
                              {exp}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      {app.housing_option && (
                        <div>
                          <strong>Housing:</strong> {app.housing_option}
                        </div>
                      )}
                      {app.residency_tier && (
                        <div>
                          <strong>Tier:</strong> {app.residency_tier}
                        </div>
                      )}
                    </div>
                  </div>
                  {(app.excited_to_build || app.contribution) && (
                    <div className="mt-4 pt-4 border-t space-y-2">
                      {app.excited_to_build && (
                        <div>
                          <strong className="text-sm">Excited to build:</strong>
                          <p className="text-sm text-muted-foreground mt-1">{app.excited_to_build}</p>
                        </div>
                      )}
                      {app.contribution && (
                        <div>
                          <strong className="text-sm">Contribution:</strong>
                          <p className="text-sm text-muted-foreground mt-1">{app.contribution}</p>
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              ))}
            {applications.filter(app => app.seeking_experiences?.includes(selectedExperience)).length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No applicants found for this experience.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;