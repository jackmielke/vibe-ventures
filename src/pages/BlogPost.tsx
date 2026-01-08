import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import venturesBg from "@/assets/ventures-bg.png";

interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author_name: string | null;
  published_at: string | null;
  tags: string[];
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchPost(slug);
    }
  }, [slug]);

  const fetchPost = async (postSlug: string) => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", postSlug)
      .eq("is_published", true)
      .maybeSingle();

    if (error || !data) {
      setNotFound(true);
    } else {
      setPost(data);
      document.title = `${data.title} | Vibe Ventures Blog`;
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold uppercase mb-4">Post Not Found</h1>
        <p className="text-white/60 mb-8">The post you're looking for doesn't exist.</p>
        <Link 
          to="/blog"
          className="px-6 py-3 border-4 border-white uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-colors"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Banner */}
      <div 
        className="relative h-[60vh] flex items-end"
        style={{
          backgroundImage: post.cover_image_url 
            ? `url(${post.cover_image_url})` 
            : `url(${venturesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 pb-12">
          <Link 
            to="/blog"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 uppercase tracking-wide text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          {post.published_at && (
            <p className="text-sm uppercase tracking-widest text-white/60 mb-3">
              {format(new Date(post.published_at), "MMMM d, yyyy")}
              {post.author_name && ` • ${post.author_name}`}
            </p>
          )}
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tight leading-tight"
              style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.8)' }}>
            {post.title}
          </h1>
          {post.tags && post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span 
                  key={tag}
                  className="text-xs uppercase tracking-wide px-3 py-1 border-2 border-white/50 bg-black/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 py-16">
        <div 
          className="prose prose-invert prose-lg max-w-none
            prose-headings:uppercase prose-headings:tracking-wide prose-headings:font-bold
            prose-p:text-white/80 prose-p:leading-relaxed
            prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white
            prose-blockquote:border-l-4 prose-blockquote:border-cyan-400 prose-blockquote:italic
            prose-code:bg-white/10 prose-code:px-2 prose-code:py-1
            prose-pre:bg-white/5 prose-pre:border-2 prose-pre:border-white/20"
          dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
        />
      </article>

      {/* Footer CTA */}
      <div className="border-t-4 border-white py-16 text-center">
        <p className="text-xl uppercase tracking-widest text-white/60 mb-6">
          Join the Movement
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            to="/blog"
            className="px-8 py-4 border-4 border-white text-white uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-colors"
          >
            More Posts
          </Link>
          <Link 
            to="/ventures"
            className="px-8 py-4 bg-white text-black border-4 border-white uppercase tracking-widest font-bold hover:bg-cyan-400 hover:border-cyan-400 transition-colors"
          >
            Explore Ventures
          </Link>
        </div>
      </div>
    </div>
  );
};

// Enhanced markdown formatting with support for bold, italic, line breaks, links, and more
function formatContent(content: string): string {
  // Process inline formatting (bold, italic, links, code)
  const processInline = (text: string): string => {
    return text
      // Bold: **text** or __text__
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.+?)__/g, '<strong>$1</strong>')
      // Italic: *text* or _text_
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/_(.+?)_/g, '<em>$1</em>')
      // Inline code: `code`
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Links: [text](url)
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  };

  // Split content into blocks (separated by double newlines)
  const blocks = content.split(/\n\n+/);
  
  return blocks.map(block => {
    const trimmed = block.trim();
    if (!trimmed) return '';
    
    // Headers
    if (trimmed.startsWith('### ')) {
      return `<h3>${processInline(trimmed.slice(4))}</h3>`;
    }
    if (trimmed.startsWith('## ')) {
      return `<h2>${processInline(trimmed.slice(3))}</h2>`;
    }
    if (trimmed.startsWith('# ')) {
      return `<h1>${processInline(trimmed.slice(2))}</h1>`;
    }
    
    // Blockquotes (can be multiline)
    if (trimmed.startsWith('> ')) {
      const quoteContent = trimmed
        .split('\n')
        .map(line => line.replace(/^>\s?/, ''))
        .join('<br />');
      return `<blockquote>${processInline(quoteContent)}</blockquote>`;
    }
    
    // Unordered lists
    if (trimmed.match(/^[-*]\s/)) {
      const items = trimmed
        .split('\n')
        .filter(line => line.match(/^[-*]\s/))
        .map(line => `<li>${processInline(line.replace(/^[-*]\s/, ''))}</li>`)
        .join('');
      return `<ul>${items}</ul>`;
    }
    
    // Ordered lists
    if (trimmed.match(/^\d+\.\s/)) {
      const items = trimmed
        .split('\n')
        .filter(line => line.match(/^\d+\.\s/))
        .map(line => `<li>${processInline(line.replace(/^\d+\.\s/, ''))}</li>`)
        .join('');
      return `<ol>${items}</ol>`;
    }
    
    // Horizontal rule
    if (trimmed.match(/^[-*_]{3,}$/)) {
      return '<hr />';
    }
    
    // Regular paragraph - preserve single line breaks within
    const paragraphContent = trimmed
      .split('\n')
      .map(line => processInline(line))
      .join('<br />');
    
    return `<p>${paragraphContent}</p>`;
  }).join('');
}

export default BlogPost;
