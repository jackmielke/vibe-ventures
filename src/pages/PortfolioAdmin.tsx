import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/ui/image-upload";
import { Plus, Save, X, Trash2, Loader2, Link as LinkIcon, Upload } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface ProjectForm {
  title: string;
  description: string;
  url: string;
  image_url: string;
  tags: string[];
  community_id?: string;
}

interface CSVProject {
  Title: string;
  Description: string;
  "Cover Image URL": string;
  "Play URL": string;
  "Game Page Link"?: string;
  "Token Address"?: string;
}

const PortfolioAdmin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [formData, setFormData] = useState<ProjectForm>({
    title: "",
    description: "",
    url: "",
    image_url: "",
    tags: [],
    community_id: "4202857f-13fd-4407-8906-3f8ffe63e510", // Vibe community ID
  });
  const [tagInput, setTagInput] = useState("");
  const [urlToFetch, setUrlToFetch] = useState("");
  const [isImporting, setIsImporting] = useState(false);

  const { data: projects, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const createProject = useMutation({
    mutationFn: async (project: ProjectForm) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: userData } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();

      const { error } = await supabase.from("projects").insert({
        title: project.title,
        description: project.description,
        url: project.url,
        image_url: project.image_url,
        tags: project.tags,
        community_id: project.community_id,
        created_by: userData?.id || null,
        status: "active",
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      toast.success("Project added successfully!");
      setIsAdding(false);
      setFormData({
        title: "",
        description: "",
        url: "",
        image_url: "",
        tags: [],
        community_id: "4202857f-13fd-4407-8906-3f8ffe63e510",
      });
    },
    onError: (error) => {
      toast.error("Failed to add project: " + error.message);
    },
  });

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      toast.success("Project deleted!");
    },
    onError: (error) => {
      toast.error("Failed to delete: " + error.message);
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
        setFormData(prev => ({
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

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }));
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const handleCSVUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const text = await file.text();
      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: userData } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();

      const projects = lines.slice(1)
        .filter(line => line.trim())
        .map(line => {
          const values = line.split(',').map(v => v.trim());
          const project: any = {};
          headers.forEach((header, index) => {
            project[header] = values[index]?.replace(/^"|"$/g, '') || '';
          });
          return project;
        });

      for (const project of projects) {
        await supabase.from("projects").insert({
          title: project.Title,
          description: project.Description,
          url: project["Play URL"],
          image_url: project["Cover Image URL"],
          tags: [],
          community_id: "4202857f-13fd-4407-8906-3f8ffe63e510",
          created_by: userData?.id || null,
          status: "active",
        });
      }

      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      toast.success(`Imported ${projects.length} projects!`);
    } catch (error: any) {
      console.error("Import error:", error);
      toast.error("Failed to import CSV: " + error.message);
    } finally {
      setIsImporting(false);
      if (event.target) event.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Portfolio Admin
            </h1>
            <p className="text-muted-foreground mt-2">Manage your portfolio projects</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/portfolio")}>
              View Portfolio
            </Button>
            <label htmlFor="csv-upload">
              <Button variant="outline" className="gap-2" disabled={isImporting} asChild>
                <span>
                  {isImporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Importing...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Import CSV
                    </>
                  )}
                </span>
              </Button>
            </label>
            <input
              id="csv-upload"
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="hidden"
            />
            <Button onClick={() => setIsAdding(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Project
            </Button>
          </div>
        </div>

        {/* Add Project Form */}
        {isAdding && (
          <Card className="p-6 border-primary/20">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Add New Project</h2>
                <Button variant="ghost" size="icon" onClick={() => setIsAdding(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* URL Fetcher */}
              <div className="space-y-2">
                <Label>Fetch Metadata from URL</Label>
                <div className="flex gap-2">
                <Input
                  placeholder="https://example.com or paste URL"
                  value={urlToFetch}
                  onChange={handleUrlChange}
                />
                  <Button onClick={() => fetchMetadata()} disabled={isFetching} className="gap-2">
                    {isFetching ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LinkIcon className="w-4 h-4" />
                    )}
                    Fetch
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Project Title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Project description..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">URL *</Label>
                <Input
                  id="url"
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="https://example.com"
                />
              </div>

              <div className="space-y-2">
                <Label>Project Image</Label>
                <ImageUpload
                  value={formData.image_url}
                  onChange={(url) => setFormData(prev => ({ ...prev, image_url: url }))}
                  bucket="portfolio-images"
                  aspectRatio={16/9}
                  maxWidth={1200}
                  maxHeight={675}
                  placeholder="Drag and drop a project image or click to upload"
                />
                <p className="text-sm text-muted-foreground">
                  Or paste an image URL below:
                </p>
                <Input
                  id="image_url"
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (press Enter to add)</Label>
                <Input
                  id="tags"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="Type tag and press Enter"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="gap-1">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="ml-1 hover:text-destructive">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => createProject.mutate(formData)}
                disabled={!formData.title || !formData.url || createProject.isPending}
                className="w-full gap-2"
              >
                {createProject.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                Save Project
              </Button>
            </div>
          </Card>
        )}

        {/* Projects List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Existing Projects</h2>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-40 bg-card animate-pulse rounded-lg" />
              ))}
            </div>
          ) : projects && projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project) => (
                <Card key={project.id} className="p-4 hover:border-primary/50 transition-colors">
                  <div className="flex gap-4">
                    {project.image_url && (
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1 space-y-2">
                      <h3 className="font-bold text-lg">{project.title}</h3>
                      {project.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {project.description}
                        </p>
                      )}
                      {project.tags && project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {project.tags.map((tag: string, i: number) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteProject.mutate(project.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No projects yet. Add your first one!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioAdmin;
