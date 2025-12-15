import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import venturesBg from "@/assets/ventures-bg.png";
import PublicNav from "@/components/PublicNav";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  author_name: string | null;
  published_at: string | null;
  tags: string[];
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Blog | Vibe Ventures";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("id, slug, title, excerpt, cover_image_url, author_name, published_at, tags")
      .eq("is_published", true)
      .order("published_at", { ascending: false });

    if (!error && data) {
      setPosts(data);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <PublicNav title="Blog" />
      
      {/* Hero Banner */}
      <div 
        className="relative h-[50vh] flex items-center justify-center pt-16"
        style={{
          backgroundImage: `url(${venturesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight"
              style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.8)' }}>
            BLOG
          </h1>
          <p className="mt-4 text-xl md:text-2xl uppercase tracking-widest text-white/80">
            Stories from the movement
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl uppercase tracking-wide text-white/60">
              No posts yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group block bg-black border-4 border-white hover:border-cyan-400 transition-colors"
              >
                {post.cover_image_url ? (
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.cover_image_url} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-white/10 flex items-center justify-center">
                    <span className="text-4xl uppercase font-bold text-white/20">VV</span>
                  </div>
                )}
                <div className="p-6">
                  {post.published_at && (
                    <p className="text-sm uppercase tracking-widest text-white/60 mb-2">
                      {format(new Date(post.published_at), "MMM d, yyyy")}
                    </p>
                  )}
                  <h2 className="text-xl font-bold uppercase tracking-wide group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="mt-3 text-white/70 line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span 
                          key={tag}
                          className="text-xs uppercase tracking-wide px-2 py-1 border border-white/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t-4 border-white py-12 text-center">
        <Link 
          to="/"
          className="inline-block px-8 py-4 border-4 border-white text-white uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Blog;
