import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Eye, ExternalLink, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author_name: string | null;
  published_at: string | null;
  is_published: boolean | null;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
}

const emptyPost = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image_url: "",
  author_name: "Vibe Ventures",
  tags: "",
  is_published: false,
};

export function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newPost, setNewPost] = useState(emptyPost);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editFormData, setEditFormData] = useState(emptyPost);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch posts");
      console.error(error);
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const createPost = async () => {
    if (!newPost.title.trim()) {
      toast.error("Title is required");
      return;
    }

    setSaving(true);
    const slug = newPost.slug || generateSlug(newPost.title);
    const tags = newPost.tags ? newPost.tags.split(",").map(t => t.trim()).filter(Boolean) : [];

    const { error } = await supabase.from("blog_posts").insert({
      title: newPost.title.trim(),
      slug,
      excerpt: newPost.excerpt.trim() || null,
      content: newPost.content.trim(),
      cover_image_url: newPost.cover_image_url.trim() || null,
      author_name: newPost.author_name.trim() || "Vibe Ventures",
      tags,
      is_published: newPost.is_published,
      published_at: newPost.is_published ? new Date().toISOString() : null,
    });

    if (error) {
      toast.error("Failed to create post");
      console.error(error);
    } else {
      toast.success("Post created!");
      setCreateDialogOpen(false);
      setNewPost(emptyPost);
      fetchPosts();
    }
    setSaving(false);
  };

  const openEditDialog = (post: BlogPost) => {
    setEditingPost(post);
    setEditFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      content: post.content,
      cover_image_url: post.cover_image_url || "",
      author_name: post.author_name || "Vibe Ventures",
      tags: post.tags?.join(", ") || "",
      is_published: post.is_published || false,
    });
    setEditDialogOpen(true);
  };

  const updatePost = async () => {
    if (!editingPost || !editFormData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    setSaving(true);
    const tags = editFormData.tags ? editFormData.tags.split(",").map(t => t.trim()).filter(Boolean) : [];
    const wasPublished = editingPost.is_published;
    const isNowPublished = editFormData.is_published;

    const { error } = await supabase
      .from("blog_posts")
      .update({
        title: editFormData.title.trim(),
        slug: editFormData.slug || generateSlug(editFormData.title),
        excerpt: editFormData.excerpt.trim() || null,
        content: editFormData.content.trim(),
        cover_image_url: editFormData.cover_image_url.trim() || null,
        author_name: editFormData.author_name.trim() || "Vibe Ventures",
        tags,
        is_published: isNowPublished,
        published_at: !wasPublished && isNowPublished ? new Date().toISOString() : editingPost.published_at,
      })
      .eq("id", editingPost.id);

    if (error) {
      toast.error("Failed to update post");
      console.error(error);
    } else {
      toast.success("Post updated!");
      setEditDialogOpen(false);
      setEditingPost(null);
      fetchPosts();
    }
    setSaving(false);
  };

  const deletePost = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    const { error } = await supabase.from("blog_posts").delete().eq("id", id);

    if (error) {
      toast.error("Failed to delete post");
      console.error(error);
    } else {
      toast.success("Post deleted");
      fetchPosts();
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const newStatus = !post.is_published;
    const { error } = await supabase
      .from("blog_posts")
      .update({
        is_published: newStatus,
        published_at: newStatus ? new Date().toISOString() : post.published_at,
      })
      .eq("id", post.id);

    if (error) {
      toast.error("Failed to update post");
    } else {
      toast.success(newStatus ? "Post published!" : "Post unpublished");
      fetchPosts();
    }
  };

  const publishedCount = posts.filter(p => p.is_published).length;
  const draftCount = posts.filter(p => !p.is_published).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-black uppercase">Blog</h2>
          <p className="text-black/50 text-sm">Create and manage blog posts</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-black/80 border-4 border-black font-black uppercase">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-black uppercase">Create New Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="text-black/70 font-bold">Title *</Label>
                <Input
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="Post title"
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Slug (auto-generated if empty)</Label>
                <Input
                  value={newPost.slug}
                  onChange={(e) => setNewPost({ ...newPost, slug: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="post-url-slug"
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Excerpt</Label>
                <Textarea
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="Brief description for listing..."
                  rows={2}
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Content *</Label>
                <Textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1 font-mono text-sm"
                  placeholder="Write your post content here... (supports basic markdown)"
                  rows={12}
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Cover Image URL</Label>
                <Input
                  value={newPost.cover_image_url}
                  onChange={(e) => setNewPost({ ...newPost, cover_image_url: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="https://..."
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Author Name</Label>
                <Input
                  value={newPost.author_name}
                  onChange={(e) => setNewPost({ ...newPost, author_name: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="Vibe Ventures"
                />
              </div>
              <div>
                <Label className="text-black/70 font-bold">Tags (comma-separated)</Label>
                <Input
                  value={newPost.tags}
                  onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                  className="bg-white border-2 border-black text-black mt-1"
                  placeholder="community, tech, residency"
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={newPost.is_published}
                  onCheckedChange={(checked) => setNewPost({ ...newPost, is_published: checked })}
                />
                <Label className="text-black/70">Publish immediately</Label>
              </div>
              <Button
                onClick={createPost}
                disabled={saving}
                className="w-full bg-black text-white hover:bg-black/80 border-4 border-black font-black uppercase"
              >
                {saving ? "Creating..." : "Create Post"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="bg-white border-4 border-black">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-black">{posts.length}</div>
            <div className="text-xs text-black/50 uppercase font-bold">Total Posts</div>
          </CardContent>
        </Card>
        <Card className="bg-cyan-400 border-4 border-black">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-black">{publishedCount}</div>
            <div className="text-xs text-black/70 uppercase font-bold">Published</div>
          </CardContent>
        </Card>
        <Card className="bg-lime-400 border-4 border-black">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-black">{draftCount}</div>
            <div className="text-xs text-black/70 uppercase font-bold">Drafts</div>
          </CardContent>
        </Card>
      </div>

      {/* Posts List */}
      {loading ? (
        <div className="text-center py-12 text-black/50">Loading posts...</div>
      ) : posts.length === 0 ? (
        <Card className="bg-white border-4 border-black">
          <CardContent className="p-12 text-center">
            <BookOpen className="w-12 h-12 mx-auto text-black/20 mb-4" />
            <h3 className="text-lg font-black text-black uppercase mb-2">No posts yet</h3>
            <p className="text-black/50 text-sm">Create your first blog post to get started</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <Card key={post.id} className="bg-white border-4 border-black hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-black truncate">{post.title}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 border-2 border-black font-bold uppercase ${
                          post.is_published
                            ? "bg-cyan-400 text-black"
                            : "bg-lime-400 text-black"
                        }`}
                      >
                        {post.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="text-sm text-black/50 truncate">{post.excerpt || "No excerpt"}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-black/30">/{post.slug}</span>
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex gap-1">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-xs bg-black/10 text-black/60 px-1.5 py-0.5">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {post.is_published && (
                      <Link to={`/blog/${post.slug}`} target="_blank">
                        <Button variant="ghost" size="icon" className="text-black/50 hover:text-black">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </Link>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => togglePublish(post)}
                      className="text-black/50 hover:text-black"
                    >
                      <Eye className={`w-4 h-4 ${post.is_published ? "text-cyan-600" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEditDialog(post)}
                      className="text-black/50 hover:text-black"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deletePost(post.id)}
                      className="text-black/50 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-black uppercase">Edit Post</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label className="text-black/70 font-bold">Title *</Label>
              <Input
                value={editFormData.title}
                onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Slug</Label>
              <Input
                value={editFormData.slug}
                onChange={(e) => setEditFormData({ ...editFormData, slug: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Excerpt</Label>
              <Textarea
                value={editFormData.excerpt}
                onChange={(e) => setEditFormData({ ...editFormData, excerpt: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
                rows={2}
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Content *</Label>
              <Textarea
                value={editFormData.content}
                onChange={(e) => setEditFormData({ ...editFormData, content: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1 font-mono text-sm"
                rows={12}
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Cover Image URL</Label>
              <Input
                value={editFormData.cover_image_url}
                onChange={(e) => setEditFormData({ ...editFormData, cover_image_url: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Author Name</Label>
              <Input
                value={editFormData.author_name}
                onChange={(e) => setEditFormData({ ...editFormData, author_name: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
              />
            </div>
            <div>
              <Label className="text-black/70 font-bold">Tags (comma-separated)</Label>
              <Input
                value={editFormData.tags}
                onChange={(e) => setEditFormData({ ...editFormData, tags: e.target.value })}
                className="bg-white border-2 border-black text-black mt-1"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={editFormData.is_published}
                onCheckedChange={(checked) => setEditFormData({ ...editFormData, is_published: checked })}
              />
              <Label className="text-black/70">Published</Label>
            </div>
            <Button
              onClick={updatePost}
              disabled={saving}
              className="w-full bg-black text-white hover:bg-black/80 border-4 border-black font-black uppercase"
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}