import { motion } from "framer-motion";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Settings, LayoutGrid, List, Heart } from "lucide-react";
import portfolioHero from "@/assets/portfolio-hero.png";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

type ViewMode = "list" | "gallery";

const Portfolio = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>("list");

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
      return data;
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

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Button */}
      <Button
        onClick={() => navigate("/portfolio/admin")}
        className="fixed top-24 right-8 z-50 gap-2"
        size="sm"
        variant="outline"
      >
        <Settings className="w-4 h-4" />
        Admin
      </Button>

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
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        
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
              Projects built by our community
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Projects Section */}
      <div className="container mx-auto px-4 py-12">
        {/* View Toggle */}
        <div className="flex justify-end mb-8 gap-2">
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

        {isLoading ? (
          <div className={viewMode === "list" ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={viewMode === "list" ? "h-32 bg-card animate-pulse rounded-xl" : "h-[400px] bg-card animate-pulse rounded-xl"} />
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
                    <div className="flex flex-col md:flex-row gap-4 p-4">
                      {/* Thumbnail */}
                      {project.image_url && (
                        <div className="relative w-full md:w-48 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={project.image_url}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      )}
                      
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
                      
                       {/* Link */}
                      <div className="flex items-center md:items-start gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleLike(project.id)}
                          className="gap-2 shrink-0"
                        >
                          <Heart 
                            className={`w-4 h-4 ${userLikes?.includes(project.id) ? 'fill-current text-red-500' : ''}`} 
                          />
                          <span className="text-sm">{project.project_likes?.[0]?.count || 0}</span>
                        </Button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium text-sm whitespace-nowrap"
                        >
                          View Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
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
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="group h-full overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
                    {/* Project Image */}
                    {project.image_url && (
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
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
                      
                      {/* Link */}
                      <div className="flex items-center justify-between">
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
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                        >
                          View Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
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
    </div>
  );
};

export default Portfolio;
