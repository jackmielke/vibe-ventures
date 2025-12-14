import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Heart, MessageCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";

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
   return <div className="min-h-screen bg-black text-white">
      <StarCursorTrail />
      
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b-4 border-white">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 text-white hover:text-white/80 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-black uppercase tracking-tight">Back</span>
          </Link>
          <span className="font-black text-xl uppercase tracking-tight">Portfolio</span>
          <div className="w-20" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter"
            style={{ textShadow: "4px 4px 0px rgba(255,255,255,0.1)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Community Portfolio
          </motion.h1>
          <motion.p 
            className="mt-6 text-xl text-white/70 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Explore projects built by our community of dreamers and builders.
          </motion.p>
        </div>
      </section>

      {/* Sort Controls */}
      <div className="container mx-auto px-6 pb-8">
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setSortBy("likes")}
            className={`px-6 py-3 font-black uppercase tracking-wide border-4 border-white transition-all ${
              sortBy === "likes" 
                ? "bg-white text-black" 
                : "bg-transparent text-white hover:bg-white hover:text-black"
            }`}
          >
            <Heart className="w-4 h-4 inline-block mr-2" />
            Most Liked
          </button>
          <button 
            onClick={() => setSortBy("recent")}
            className={`px-6 py-3 font-black uppercase tracking-wide border-4 border-white transition-all ${
              sortBy === "recent" 
                ? "bg-white text-black" 
                : "bg-transparent text-white hover:bg-white hover:text-black"
            }`}
          >
            Most Recent
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <section className="container mx-auto px-6 pb-24">
        {error ? (
          <motion.div 
            className="text-center py-20" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
          >
            <p className="text-2xl text-red-400 mb-4">Error loading projects</p>
            <p className="text-white/60">{error.message}</p>
          </motion.div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-white">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-[400px] bg-white/5 animate-pulse border-4 border-white" />
            ))}
          </div>
        ) : sortedProjects.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {sortedProjects.map((project, index) => (
              <motion.div 
                key={project.id} 
                className="border-4 border-white bg-black group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => window.open(project.play_url, '_blank')}
              >
                {/* Project Thumbnail */}
                <div className="relative h-48 overflow-hidden border-b-4 border-white">
                  {project.thumbnail_url ? (
                    <img 
                      src={project.thumbnail_url} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/10">
                      <ExternalLink className="w-12 h-12 text-white/40" />
                    </div>
                  )}
                </div>
                
                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-accent transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-white/60 line-clamp-3">
                        {project.description}
                      </p>
                    )}
                  </div>
                  
                  {/* Engagement Actions */}
                  <div className="flex items-center gap-4 pt-2">
                    <button 
                      className={`flex items-center gap-2 font-bold uppercase text-sm transition-colors ${
                        likedProjects.has(project.id) 
                          ? "text-accent" 
                          : "text-white/60 hover:text-white"
                      }`}
                      onClick={e => handleLike(e, project.id)}
                      disabled={likedProjects.has(project.id)}
                    >
                      <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? "fill-current" : ""}`} />
                      <span>{project.likes_count}</span>
                    </button>
                    
                    <Dialog 
                      open={commentDialogOpen === project.id} 
                      onOpenChange={open => {
                        setCommentDialogOpen(open ? project.id : null);
                        if (!open) setCommentText("");
                      }}
                    >
                      <DialogTrigger asChild>
                        <button 
                          className="flex items-center gap-2 font-bold uppercase text-sm text-white/60 hover:text-white transition-colors"
                          onClick={e => e.stopPropagation()}
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{project.comments_count}</span>
                        </button>
                      </DialogTrigger>
                      <DialogContent onClick={e => e.stopPropagation()} className="max-w-lg bg-black border-4 border-white">
                        <DialogHeader>
                          <DialogTitle className="text-white font-black uppercase">Comments</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          {commentsData && commentsData.data.length > 0 ? (
                            <ScrollArea className="h-[300px] pr-4">
                              <div className="space-y-4">
                                {commentsData.data.map((comment) => (
                                  <div key={comment.id} className="space-y-1">
                                    <div className="flex items-start gap-3">
                                      <div className="w-8 h-8 border-2 border-white flex items-center justify-center flex-shrink-0">
                                        <MessageCircle className="w-4 h-4 text-white" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="text-sm text-white break-words">{comment.content}</p>
                                        <p className="text-xs text-white/40 mt-1">
                                          {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </ScrollArea>
                          ) : (
                            <div className="h-[100px] flex items-center justify-center text-white/40 text-sm">
                              No comments yet. Be the first to comment!
                            </div>
                          )}
                          
                          <div className="border-t-4 border-white pt-4 space-y-3">
                            <Textarea 
                              placeholder="Share your thoughts..." 
                              value={commentText} 
                              onChange={e => setCommentText(e.target.value)} 
                              maxLength={1000} 
                              rows={3} 
                              className="resize-none bg-black border-2 border-white text-white placeholder:text-white/40" 
                            />
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-white/40">
                                {commentText.length}/1000
                              </span>
                              <button 
                                onClick={() => handleCommentSubmit(project.id)} 
                                disabled={commentMutation.isPending || commentText.trim().length < 1}
                                className="px-6 py-2 bg-white text-black font-black uppercase tracking-wide border-4 border-white hover:bg-transparent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {commentMutation.isPending ? "Posting..." : "Post"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-20 border-4 border-white" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
          >
            <p className="text-2xl text-white/60 font-black uppercase">No projects available yet.</p>
          </motion.div>
        )}
      </section>
    </div>;
};
export default Portfolio;