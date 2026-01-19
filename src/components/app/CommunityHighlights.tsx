import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { BookOpen, Image as ImageIcon, Users, Calendar, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import { format } from "date-fns";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string | null;
  slug: string;
}

interface GalleryPhoto {
  id: string;
  image_url: string;
  title: string | null;
  created_at: string;
}

interface CommunityStats {
  totalMembers: number;
  totalNotes: number;
  totalEvents: number;
  recentActivity: number;
}

export function CommunityHighlights() {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    totalMembers: 0,
    totalNotes: 0,
    totalEvents: 0,
    recentActivity: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch recent blog posts
        const { data: posts } = await supabase
          .from("blog_posts")
          .select("id, title, excerpt, cover_image_url, published_at, slug")
          .eq("is_published", true)
          .order("published_at", { ascending: false, nullsFirst: false })
          .limit(3);

        // Fetch recent gallery photos
        const { data: photos } = await supabase
          .from("gallery_photos")
          .select("id, image_url, title, created_at")
          .eq("community_id", COMMUNITY_ID)
          .eq("is_visible", true)
          .order("created_at", { ascending: false })
          .limit(6);

        // Fetch community stats
        const [membersResult, notesResult, eventsResult] = await Promise.all([
          supabase
            .from("community_members")
            .select("id", { count: "exact", head: true })
            .eq("community_id", COMMUNITY_ID),
          supabase
            .from("notes")
            .select("id", { count: "exact", head: true })
            .eq("community_id", COMMUNITY_ID),
          supabase
            .from("events")
            .select("id", { count: "exact", head: true })
            .eq("community_id", COMMUNITY_ID)
            .gte("event_start_time", new Date().toISOString()),
        ]);

        setBlogPosts(posts || []);
        setGalleryPhotos(photos || []);
        setStats({
          totalMembers: membersResult.count || 0,
          totalNotes: notesResult.count || 0,
          totalEvents: eventsResult.count || 0,
          recentActivity: (posts?.length || 0) + (photos?.length || 0),
        });
      } catch (error) {
        console.error("Error fetching community highlights:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="border-4 border-white/30 bg-black/40 backdrop-blur-sm p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-white/10 w-1/3" />
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-white/5" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="border-4 border-white/30 bg-black/40 backdrop-blur-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:p-5 border-b-4 border-white/30 bg-gradient-to-r from-cyan-400/20 to-purple-400/20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="font-black text-white uppercase tracking-wide">Community Highlights</h3>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard
            icon={<Users className="w-4 h-4" />}
            label="Members"
            value={stats.totalMembers}
            color="text-cyan-400"
            onClick={() => navigate("/app/members")}
          />
          <StatCard
            icon={<BookOpen className="w-4 h-4" />}
            label="Notes"
            value={stats.totalNotes}
            color="text-yellow-400"
            onClick={() => navigate("/app/notes")}
          />
          <StatCard
            icon={<Calendar className="w-4 h-4" />}
            label="Events"
            value={stats.totalEvents}
            color="text-orange-400"
            onClick={() => navigate("/app/events")}
          />
          <StatCard
            icon={<TrendingUp className="w-4 h-4" />}
            label="Activity"
            value={stats.recentActivity}
            color="text-purple-400"
          />
        </div>

        {/* Recent Blog Posts */}
        {blogPosts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Recent Posts
              </h4>
              <button
                onClick={() => navigate("/app/blog")}
                className="text-xs font-bold text-white/60 hover:text-white uppercase flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {blogPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Recent Gallery Photos */}
        {galleryPhotos.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Recent Photos
              </h4>
              <button
                onClick={() => navigate("/app/gallery")}
                className="text-xs font-bold text-white/60 hover:text-white uppercase flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {galleryPhotos.map((photo) => (
                <GalleryPhotoCard key={photo.id} photo={photo} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {blogPosts.length === 0 && galleryPhotos.length === 0 && (
          <div className="text-center py-8">
            <Sparkles className="w-12 h-12 mx-auto mb-3 text-white/20" />
            <p className="text-white/50 text-sm">No recent activity yet</p>
            <p className="text-white/30 text-xs mt-1">Start creating content to see highlights here!</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  onClick?: () => void;
}) {
  const Component = onClick ? "button" : "div";
  return (
    <Component
      onClick={onClick}
      className={`text-left p-3 border-2 border-white/10 bg-white/5 hover:bg-white/10 transition-all ${
        onClick ? "cursor-pointer hover:border-white/30" : ""
      }`}
    >
      <div className={`${color} mb-1`}>{icon}</div>
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-[10px] font-bold text-white/60 uppercase tracking-wider">{label}</div>
    </Component>
  );
}

function BlogPostCard({ post }: { post: BlogPost }) {
  const navigate = useNavigate();
  
  return (
    <button
      onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
      className="group text-left border-2 border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all overflow-hidden"
    >
      {post.cover_image_url && (
        <div className="aspect-video w-full overflow-hidden bg-black/20">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-3">
        <h5 className="font-bold text-white text-sm mb-1 line-clamp-2 group-hover:text-cyan-400 transition-colors">
          {post.title}
        </h5>
        {post.excerpt && (
          <p className="text-xs text-white/60 line-clamp-2">{post.excerpt}</p>
        )}
        {post.published_at && (
          <p className="text-[10px] text-white/40 mt-2 uppercase tracking-wider">
            {format(new Date(post.published_at), "MMM d, yyyy")}
          </p>
        )}
      </div>
    </button>
  );
}

function GalleryPhotoCard({ photo }: { photo: GalleryPhoto }) {
  const navigate = useNavigate();
  
  return (
    <button
      onClick={() => navigate("/app/gallery")}
      className="group aspect-square overflow-hidden border-2 border-white/10 bg-black/20 hover:border-white/30 transition-all"
    >
      <img
        src={photo.image_url}
        alt={photo.title || "Gallery photo"}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {photo.title && (
        <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-[10px] font-bold text-white truncate">{photo.title}</p>
        </div>
      )}
    </button>
  );
}
