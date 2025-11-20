import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { ExternalLink, Heart, MessageCircle } from "lucide-react";
import portfolioHero from "@/assets/portfolio-hero.png";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";

interface Creator {
  username: string;
  display_name: string;
  avatar_url: string;
  bio: string;
  website_url: string;
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  anonymous_id: string;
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

interface CommentsResponse {
  success: boolean;
  data: Comment[];
}

// Get or create anonymous ID for likes/comments
const getAnonymousId = () => {
  let id = localStorage.getItem("arcade_anonymous_id");
  if (!id) {
    id = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem("arcade_anonymous_id", id);
  }
  return id;
};

// Track liked projects
const getLikedProjects = (): Set<string> => {
  const liked = localStorage.getItem("arcade_liked_projects");
  return liked ? new Set(JSON.parse(liked)) : new Set();
};
const addLikedProject = (projectId: string) => {
  const liked = getLikedProjects();
  liked.add(projectId);
  localStorage.setItem("arcade_liked_projects", JSON.stringify([...liked]));
};
const Portfolio = () => {
  const queryClient = useQueryClient();
  const [commentDialogOpen, setCommentDialogOpen] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [sortBy, setSortBy] = useState<"likes" | "recent">("likes");
  const [likedProjects, setLikedProjects] = useState<Set<string>>(getLikedProjects());

  const {
    data: response,
    isLoading,
    error
  } = useQuery<ApiResponse>({
    queryKey: ["arcade-projects"],
    queryFn: async () => {
      const res = await fetch("https://eafphwepdowwzpeoihth.supabase.co/functions/v1/arcade-api");
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      console.log("API Response:", data);
      return data;
    },
    retry: 1,
    staleTime: 30000
  });

  // Fetch comments for a specific project
  const { data: commentsData } = useQuery<CommentsResponse>({
    queryKey: ["arcade-comments", commentDialogOpen],
    queryFn: async () => {
      if (!commentDialogOpen) return { success: true, data: [] };
      const res = await fetch(
        `https://eafphwepdowwzpeoihth.supabase.co/functions/v1/arcade-api/comments?game_id=${commentDialogOpen}`
      );
      if (!res.ok) throw new Error("Failed to fetch comments");
      return res.json();
    },
    enabled: !!commentDialogOpen,
    staleTime: 10000
  });

  const likeMutation = useMutation({
    mutationFn: async (gameId: string) => {
      const res = await fetch("https://eafphwepdowwzpeoihth.supabase.co/functions/v1/arcade-api/like", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          game_id: gameId,
          anonymous_id: getAnonymousId()
        })
      });
      if (!res.ok) throw new Error("Failed to like project");
      return res.json();
    },
    onMutate: async (gameId: string) => {
      // Optimistic update
      await queryClient.cancelQueries({
        queryKey: ["arcade-projects"]
      });
      const previousData = queryClient.getQueryData<ApiResponse>(["arcade-projects"]);
      if (previousData) {
        queryClient.setQueryData<ApiResponse>(["arcade-projects"], {
          ...previousData,
          data: previousData.data.map(project => project.id === gameId ? {
            ...project,
            likes_count: project.likes_count + 1
          } : project)
        });
      }
      setLikedProjects(prev => new Set(prev).add(gameId));
      addLikedProject(gameId);
      return {
        previousData
      };
    },
    onError: (err, gameId, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["arcade-projects"], context.previousData);
      }
      setLikedProjects(prev => {
        const newSet = new Set(prev);
        newSet.delete(gameId);
        return newSet;
      });
      toast.error("Failed to like project");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["arcade-projects"]
      });
    }
  });
  const commentMutation = useMutation({
    mutationFn: async ({
      gameId,
      content
    }: {
      gameId: string;
      content: string;
    }) => {
      const res = await fetch("https://eafphwepdowwzpeoihth.supabase.co/functions/v1/arcade-api/comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          game_id: gameId,
          content: content.trim(),
          anonymous_id: getAnonymousId()
        })
      });
      if (!res.ok) throw new Error("Failed to add comment");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["arcade-projects"]
      });
      queryClient.invalidateQueries({
        queryKey: ["arcade-comments", commentDialogOpen]
      });
      toast.success("Comment added!");
      setCommentText("");
    },
    onError: () => {
      toast.error("Failed to add comment");
    }
  });
  const handleLike = (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    if (likedProjects.has(projectId)) return;
    likeMutation.mutate(projectId);
  };
  const handleCommentSubmit = (projectId: string) => {
    if (commentText.trim().length < 1 || commentText.trim().length > 1000) {
      toast.error("Comment must be between 1 and 1000 characters");
      return;
    }
    commentMutation.mutate({
      gameId: projectId,
      content: commentText
    });
  };
  const projects = response?.data || [];

  // Sort projects based on selected option
  const sortedProjects = [...projects].sort((a, b) => {
    if (sortBy === "likes") {
      return b.likes_count - a.likes_count;
    } else {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });
  console.log("Projects:", projects.length, "Loading:", isLoading, "Error:", error);
  return <div className="min-h-screen bg-background">

      {/* Hero Section with Image */}
      <motion.div className="relative h-[35vh] overflow-hidden" initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 1
    }}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${portfolioHero})`
      }} />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-4">
          <motion.div initial={{
          y: 20,
          opacity: 0
        }} animate={{
          y: 0,
          opacity: 1
        }} transition={{
          delay: 0.3,
          duration: 0.8
        }} className="text-center space-y-3 max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Community Portfolio
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore exciting projects from our community ⚡
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Projects Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Sort Controls */}
        <div className="flex justify-center gap-2 mb-8">
          <Button variant={sortBy === "likes" ? "default" : "outline"} onClick={() => setSortBy("likes")} className="gap-2">
            <Heart className="w-4 h-4" />
            Most Liked
          </Button>
          <Button variant={sortBy === "recent" ? "default" : "outline"} onClick={() => setSortBy("recent")} className="gap-2">
            Most Recent
          </Button>
        </div>

        {error ? <motion.div className="text-center py-20" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.6
      }}>
            <p className="text-2xl text-destructive mb-4">Error loading projects</p>
            <p className="text-muted-foreground">{error.message}</p>
          </motion.div> : isLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-[420px] bg-card animate-pulse rounded-xl" />)}
          </div> : sortedProjects.length > 0 ? <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }}>
            {sortedProjects.map((project, index) => <motion.div key={project.id} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: index * 0.05
        }}>
                <Card className="group h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm cursor-pointer" onClick={() => window.open(project.play_url, '_blank')}>
                  {/* Project Thumbnail */}
                  <div className="relative h-56 overflow-hidden bg-muted">
                    {project.thumbnail_url ? <img src={project.thumbnail_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" /> : <div className="w-full h-full flex items-center justify-center">
                        <ExternalLink className="w-12 h-12 text-muted-foreground" />
                      </div>}
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Project Content */}
                  <div className="p-5 space-y-4">
                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      {project.description && <p className="text-sm text-muted-foreground line-clamp-3">
                          {project.description}
                        </p>}
                    </div>
                    
                    {/* Engagement Actions */}
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className={`gap-1.5 transition-colors ${likedProjects.has(project.id) ? "text-primary hover:text-primary" : "hover:text-primary"}`} onClick={e => handleLike(e, project.id)} disabled={likedProjects.has(project.id)}>
                        <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? "fill-current" : ""}`} />
                        <span>{project.likes_count}</span>
                      </Button>
                      
                      <Dialog open={commentDialogOpen === project.id} onOpenChange={open => {
                  setCommentDialogOpen(open ? project.id : null);
                  if (!open) setCommentText("");
                }}>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="gap-1.5 hover:text-primary" onClick={e => e.stopPropagation()}>
                            <MessageCircle className="w-4 h-4" />
                            <span>{project.comments_count}</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent onClick={e => e.stopPropagation()} className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle>Comments</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            {/* Existing Comments */}
                            {commentsData && commentsData.data.length > 0 ? (
                              <ScrollArea className="h-[300px] pr-4">
                                <div className="space-y-4">
                                  {commentsData.data.map((comment) => (
                                    <div key={comment.id} className="space-y-1">
                                      <div className="flex items-start gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                          <MessageCircle className="w-4 h-4 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <p className="text-sm text-foreground break-words">{comment.content}</p>
                                          <p className="text-xs text-muted-foreground mt-1">
                                            {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </ScrollArea>
                            ) : (
                              <div className="h-[100px] flex items-center justify-center text-muted-foreground text-sm">
                                No comments yet. Be the first to comment!
                              </div>
                            )}
                            
                            {/* Add Comment Form */}
                            <div className="border-t pt-4 space-y-3">
                              <Textarea 
                                placeholder="Share your thoughts... (1-1000 characters)" 
                                value={commentText} 
                                onChange={e => setCommentText(e.target.value)} 
                                maxLength={1000} 
                                rows={3} 
                                className="resize-none" 
                              />
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">
                                  {commentText.length}/1000
                                </span>
                                <Button 
                                  onClick={() => handleCommentSubmit(project.id)} 
                                  disabled={commentMutation.isPending || commentText.trim().length < 1}
                                >
                                  {commentMutation.isPending ? "Posting..." : "Post Comment"}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </Card>
              </motion.div>)}
          </motion.div> : <motion.div className="text-center py-20" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.6
      }}>
            <p className="text-2xl text-muted-foreground">No projects available at the moment.</p>
          </motion.div>}
      </div>
    </div>;
};
export default Portfolio;