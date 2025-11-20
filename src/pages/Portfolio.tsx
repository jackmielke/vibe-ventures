import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { ExternalLink, Heart, MessageCircle, User } from "lucide-react";
import portfolioHero from "@/assets/portfolio-hero.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Creator {
  username: string;
  display_name: string;
  avatar_url: string;
  bio: string;
  website_url: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  play_url: string;
  created_at: string;
  published_at: string;
  likes_count: number;
  comments_count: number;
  host_type: string;
  aspect_ratio: string;
  creator: Creator | null;
}

interface ApiResponse {
  success: boolean;
  count: number;
  data: Project[];
}

const Portfolio = () => {
  const { data: response, isLoading, error } = useQuery<ApiResponse>({
    queryKey: ["arcade-projects"],
    queryFn: async () => {
      const res = await fetch("https://eafphwepdowwzpeoihth.supabase.co/functions/v1/arcade-api");
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      console.log("API Response:", data);
      return data;
    },
    retry: 1,
    staleTime: 30000,
  });

  const projects = response?.data || [];
  console.log("Projects:", projects.length, "Loading:", isLoading, "Error:", error);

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
              Explore exciting projects from our creative community
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Projects Section */}
      <div className="container mx-auto px-4 py-12">
        {error ? (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl text-destructive mb-4">Error loading projects</p>
            <p className="text-muted-foreground">{error.message}</p>
          </motion.div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-[420px] bg-card animate-pulse rounded-xl" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card 
                  className="group h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm cursor-pointer"
                  onClick={() => window.open(project.play_url, '_blank')}
                >
                  {/* Project Thumbnail */}
                  <div className="relative h-56 overflow-hidden bg-muted">
                    {project.thumbnail_url ? (
                      <img
                        src={project.thumbnail_url}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ExternalLink className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Project Content */}
                  <div className="p-5 space-y-4">
                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {project.description}
                        </p>
                      )}
                    </div>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Heart className="w-4 h-4" />
                        <span>{project.likes_count}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" />
                        <span>{project.comments_count}</span>
                      </div>
                    </div>
                    
                    {/* Creator Info */}
                    {project.creator ? (
                      <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={project.creator.avatar_url} alt={project.creator.display_name} />
                          <AvatarFallback>
                            <User className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {project.creator.display_name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            @{project.creator.username}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>
                            <User className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">Anonymous</p>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl text-muted-foreground">No projects available at the moment.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
