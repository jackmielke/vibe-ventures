import { motion } from "framer-motion";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, LayoutGrid, List, Heart, Plus, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import portfolioHero from "@/assets/portfolio-hero.png";
import { useState, useEffect } from "react";
import { toast } from "sonner";

type ViewMode = "list" | "gallery";

const Portfolio = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [urlToFetch, setUrlToFetch] = useState("");
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    url: "",
    image_url: "",
  });

  // Load view preference from localStorage
  useEffect(() => {
    const savedView = localStorage.getItem("portfolio-view") as ViewMode;
    if (savedView) {
      setViewMode(savedView);
    }
  }, []);

  // Save view preference to localStorage
  const handleViewChange = (mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem("portfolio-view", mode);
  };

  const [user, setUser] = useState<any>(null);
  const queryClient = useQueryClient();

  // Get current user
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
  }, []);

  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select(`
          *,
          project_likes(count)
        `)
        .eq("status", "active")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      
      // Sort by like count (descending), then by created_at
      return data?.sort((a, b) => {
        const aLikes = a.project_likes?.[0]?.count || 0;
        const bLikes = b.project_likes?.[0]?.count || 0;
        if (bLikes !== aLikes) return bLikes - aLikes;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }) || [];
    },
  });

  // Get user's likes
  const { data: userLikes } = useQuery({
    queryKey: ["user-likes", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: userData } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();

      if (!userData) return [];

      const { data, error } = await supabase
        .from("project_likes")
        .select("project_id")
        .eq("user_id", userData.id);
      
      if (error) throw error;
      return data?.map(like => like.project_id) || [];
    },
  });

  const toggleLike = async (projectId: string) => {
    if (!user) {
      toast.error("Please sign in to like projects");
      return;
    }

    const { data: userData } = await supabase
      .from("users")
      .select("id")
      .eq("auth_user_id", user.id)
      .single();

    if (!userData) return;

    const isLiked = userLikes?.includes(projectId);

    if (isLiked) {
      await supabase
        .from("project_likes")
        .delete()
        .eq("project_id", projectId)
        .eq("user_id", userData.id);
    } else {
      await supabase
        .from("project_likes")
        .insert({ project_id: projectId, user_id: userData.id });
    }

    // Refetch
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    queryClient.invalidateQueries({ queryKey: ["user-likes"] });
  };

  const addProject = useMutation({
    mutationFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      let userId = null;

      if (user) {
        const { data: userData } = await supabase
          .from("users")
          .select("id")
          .eq("auth_user_id", user.id)
          .single();
        userId = userData?.id;
      }

      const finalUrl = newProject.url || urlToFetch;
      if (!finalUrl) {
        throw new Error("Project URL is required");
      }

      const { error } = await supabase.from("projects").insert({
        title: newProject.title,
        description: newProject.description,
        url: finalUrl,
        image_url: newProject.image_url,
        tags: [],
        community_id: "4202857f-13fd-4407-8906-3f8ffe63e510",
        created_by: userId,
        status: "active",
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project added successfully!");
      setIsAddingProject(false);
      setNewProject({ title: "", description: "", url: "", image_url: "" });
      setUrlToFetch("");
    },
    onError: (error: any) => {
      toast.error("Failed to add project: " + error.message);
    },
  });

  const fetchMetadata = async (url?: string) => {
    const urlToUse = url || urlToFetch;
    if (!urlToUse) {
      toast.error("Please enter a URL");
      return;
    }

    setIsFetching(true);
    try {
      const { data, error } = await supabase.functions.invoke("fetch-url-metadata", {
        body: { url: urlToUse },
      });

      if (error) throw error;

      if (data) {
        setNewProject(prev => ({
          ...prev,
          title: data.title || prev.title,
          description: data.description || prev.description,
          url: urlToUse,
          image_url: data.image_url || prev.image_url,
        }));
        toast.success("Metadata fetched successfully!");
      }
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast.error("Failed to fetch metadata: " + error.message);
    } finally {
      setIsFetching(false);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrlToFetch(newUrl);
    
    // Auto-fetch if it looks like a complete URL
    if (newUrl.includes('.') && (newUrl.startsWith('http') || !newUrl.includes(' '))) {
      fetchMetadata(newUrl);
    }
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section with Image */}
      <motion.div 
        className="relative h-[35vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${portfolioHero})` }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center space-y-3 max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Community Portfolio
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our exciting projects!
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Projects Section */}
      <div className="container mx-auto px-4 py-12">
        {/* View Toggle and Add Button */}
        <div className="flex justify-between items-center mb-8 gap-2">
          <Button
            onClick={() => setIsAddingProject(true)}
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </Button>
          <div className="flex gap-2">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => handleViewChange("list")}
            className="gap-2"
          >
            <List className="w-4 h-4" />
            List
          </Button>
          <Button
            variant={viewMode === "gallery" ? "default" : "outline"}
            size="sm"
            onClick={() => handleViewChange("gallery")}
            className="gap-2"
          >
            <LayoutGrid className="w-4 h-4" />
            Gallery
          </Button>
          </div>
        </div>

        {isLoading ? (
          <div className={viewMode === "list" ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className={viewMode === "list" ? "h-32" : "h-[400px]"}>
                <div className="w-full h-full bg-muted animate-pulse rounded-xl" />
              </Card>
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          viewMode === "list" ? (
            /* List View */
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
                    <div className="flex items-center gap-4 p-4">
                      {/* Content */}
                      <div className="flex-1 space-y-2">
                        <div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                          {project.description && (
                            <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
                              {project.description}
                            </p>
                          )}
                        </div>
                        
                        {/* Tags */}
                        {project.tags && project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag: string, i: number) => (
                              <Badge 
                                key={i} 
                                variant="secondary"
                                className="bg-secondary/10 text-secondary hover:bg-secondary/20 text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      
                       {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium text-sm whitespace-nowrap"
                        >
                          View Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleLike(project.id)}
                          className="gap-2"
                        >
                          <Heart 
                            className={`w-4 h-4 ${userLikes?.includes(project.id) ? 'fill-current text-red-500' : ''}`} 
                          />
                          <span className="text-sm">{project.project_likes?.[0]?.count || 0}</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Gallery View */
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                >
                  <Card className="group h-full overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
                    {/* Project Image */}
                    {project.image_url && (
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <img
                          src={project.image_url}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onLoad={(e) => e.currentTarget.classList.add('opacity-100')}
                          style={{ opacity: 0, transition: 'opacity 0.3s' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      </div>
                    )}
                    
                    {/* Project Content */}
                    <div className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        {project.description && (
                          <p className="text-muted-foreground line-clamp-3">
                            {project.description}
                          </p>
                        )}
                      </div>
                      
                      {/* Tags */}
                      {project.tags && project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag: string, i: number) => (
                            <Badge 
                              key={i} 
                              variant="secondary"
                              className="bg-secondary/10 text-secondary hover:bg-secondary/20"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                        >
                          View Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleLike(project.id)}
                          className="gap-2"
                        >
                          <Heart 
                            className={`w-5 h-5 ${userLikes?.includes(project.id) ? 'fill-current text-red-500' : ''}`} 
                          />
                          <span>{project.project_likes?.[0]?.count || 0}</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )
        ) : (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl text-muted-foreground">No projects yet. Check back soon!</p>
          </motion.div>
        )}
      </div>

      {/* Add Project Dialog */}
      <Dialog open={isAddingProject} onOpenChange={setIsAddingProject}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Your Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url-fetch">Project URL *</Label>
              <div className="flex gap-2">
                <Input
                  id="url-fetch"
                  value={urlToFetch}
                  onChange={handleUrlChange}
                  placeholder="https://yourproject.com"
                  disabled={isFetching}
                />
                {isFetching && <Loader2 className="w-4 h-4 animate-spin mt-3" />}
              </div>
              <p className="text-xs text-muted-foreground">Paste URL to auto-fetch project details</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-title">Project Title *</Label>
              <Input
                id="new-title"
                value={newProject.title}
                onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                placeholder="My Awesome Project"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Description</Label>
              <Textarea
                id="new-description"
                value={newProject.description}
                onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Tell us about your project..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-url">Project URL (optional override)</Label>
              <Input
                id="new-url"
                value={newProject.url}
                onChange={(e) => setNewProject(prev => ({ ...prev, url: e.target.value }))}
                placeholder="https://yourproject.com"
                disabled={isFetching}
              />
              <p className="text-xs text-muted-foreground">Leave blank to use URL from above</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-image">Cover Image URL</Label>
              <Input
                id="new-image"
                value={newProject.image_url}
                onChange={(e) => setNewProject(prev => ({ ...prev, image_url: e.target.value }))}
                placeholder="https://example.com/image.png"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setIsAddingProject(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => addProject.mutate()}
                disabled={!newProject.title || (!newProject.url && !urlToFetch) || addProject.isPending || isFetching}
                className="gap-2"
              >
                {addProject.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  'Add Project'
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Portfolio;
