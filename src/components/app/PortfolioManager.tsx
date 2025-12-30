import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Save, X, Trash2, Loader2, Link as LinkIcon, ExternalLink, Upload, Pencil, FileText, CheckCircle, AlertCircle, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { useUserRole } from "@/hooks/use-user-role";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface ProjectForm {
  title: string;
  description: string;
  url: string;
  image_url: string;
  tags: string[];
}

interface SortableProjectCardProps {
  project: any;
  isAdmin: boolean;
  onEdit: (project: any) => void;
  onDelete: (id: string) => void;
}

function SortableProjectCard({ project, isAdmin, onEdit, onDelete }: SortableProjectCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative bg-white/5 border-2 border-white/20 hover:border-amber-400/50 transition-colors"
    >
      {/* Drag Handle - only for admins */}
      {isAdmin && (
        <button
          {...attributes}
          {...listeners}
          className="absolute top-2 right-2 z-10 p-1.5 bg-black/60 hover:bg-black/80 text-white/60 hover:text-white cursor-grab active:cursor-grabbing transition-colors"
        >
          <GripVertical className="w-4 h-4" />
        </button>
      )}

      {/* Image */}
      {project.image_url && (
        <div className="aspect-video overflow-hidden bg-black/50">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-white text-lg line-clamp-1">{project.title}</h3>
        {project.description && (
          <p className="text-white/60 text-sm line-clamp-2">
            {project.description}
          </p>
        )}
        
        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag: string, i: number) => (
              <Badge key={i} variant="outline" className="text-xs border-white/30 text-white/70">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                +{project.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <a 
            href={project.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3" />
            View
          </a>
          
          {isAdmin && (
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(project)}
                className="h-8 w-8 text-white/60 hover:text-white hover:bg-white/10"
              >
                <Pencil className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(project.id)}
                className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-400/10"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PortfolioManager() {
  const { isAdmin } = useUserRole();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [formData, setFormData] = useState<ProjectForm>({
    title: "",
    description: "",
    url: "",
    image_url: "",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");
  const [urlToFetch, setUrlToFetch] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [isBulkImporting, setIsBulkImporting] = useState(false);
  const [bulkUrls, setBulkUrls] = useState("");
  const [bulkImportStatus, setBulkImportStatus] = useState<{url: string; status: 'pending' | 'fetching' | 'done' | 'error'; title?: string}[]>([]);

  const { data: projects, isLoading } = useQuery({
    queryKey: ["hub-projects", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .order("display_order", { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });

  const updateOrder = useMutation({
    mutationFn: async (updates: { id: string; display_order: number }[]) => {
      for (const update of updates) {
        const { error } = await supabase
          .from("projects")
          .update({ display_order: update.display_order })
          .eq("id", update.id);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
      toast.success("Order saved!");
    },
    onError: (error) => {
      toast.error("Failed to save order: " + error.message);
    },
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !projects) return;

    const oldIndex = projects.findIndex((p) => p.id === active.id);
    const newIndex = projects.findIndex((p) => p.id === over.id);
    
    const newProjects = arrayMove(projects, oldIndex, newIndex);
    const updates = newProjects.map((p, i) => ({ id: p.id, display_order: i }));
    
    // Optimistic update
    queryClient.setQueryData(["hub-projects", COMMUNITY_ID], newProjects);
    updateOrder.mutate(updates);
  };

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
        community_id: COMMUNITY_ID,
        created_by: userData?.id || null,
        status: "active",
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
      toast.success("Project added!");
      resetForm();
    },
    onError: (error) => {
      toast.error("Failed to add project: " + error.message);
    },
  });

  const updateProject = useMutation({
    mutationFn: async ({ id, ...project }: ProjectForm & { id: string }) => {
      const { error } = await supabase
        .from("projects")
        .update({
          title: project.title,
          description: project.description,
          url: project.url,
          image_url: project.image_url,
          tags: project.tags,
        })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
      toast.success("Project updated!");
      setEditingProject(null);
      resetForm();
    },
    onError: (error) => {
      toast.error("Failed to update: " + error.message);
    },
  });

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
      toast.success("Project deleted!");
    },
    onError: (error) => {
      toast.error("Failed to delete: " + error.message);
    },
  });

  const resetForm = () => {
    setFormData({ title: "", description: "", url: "", image_url: "", tags: [] });
    setTagInput("");
    setUrlToFetch("");
    setIsAdding(false);
  };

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
        toast.success("Metadata fetched!");
      }
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast.error("Failed to fetch metadata");
    } finally {
      setIsFetching(false);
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

      const projectsToImport = lines.slice(1)
        .filter(line => line.trim())
        .map(line => {
          const values = line.split(',').map(v => v.trim());
          const project: any = {};
          headers.forEach((header, index) => {
            project[header] = values[index]?.replace(/^"|"$/g, '') || '';
          });
          return project;
        });

      for (const project of projectsToImport) {
        await supabase.from("projects").insert({
          title: project.Title || project.title,
          description: project.Description || project.description,
          url: project["Play URL"] || project.url,
          image_url: project["Cover Image URL"] || project.image_url,
          tags: [],
          community_id: COMMUNITY_ID,
          created_by: userData?.id || null,
          status: "active",
        });
      }

      queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
      toast.success(`Imported ${projectsToImport.length} projects!`);
    } catch (error: any) {
      console.error("Import error:", error);
      toast.error("Failed to import CSV: " + error.message);
    } finally {
      setIsImporting(false);
      if (event.target) event.target.value = '';
    }
  };

  const handleBulkImport = async () => {
    const urls = bulkUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url && (url.startsWith('http://') || url.startsWith('https://')));

    if (urls.length === 0) {
      toast.error("No valid URLs found");
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error("Not authenticated");
      return;
    }

    const { data: userData } = await supabase
      .from("users")
      .select("id")
      .eq("auth_user_id", user.id)
      .single();

    // Initialize status for all URLs
    setBulkImportStatus(urls.map(url => ({ url, status: 'pending' })));

    let successCount = 0;

    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      
      // Update status to fetching
      setBulkImportStatus(prev => 
        prev.map((item, idx) => idx === i ? { ...item, status: 'fetching' } : item)
      );

      try {
        // Fetch metadata
        const { data, error } = await supabase.functions.invoke("fetch-url-metadata", {
          body: { url },
        });

        if (error) throw error;

        // Insert project
        await supabase.from("projects").insert({
          title: data?.title || new URL(url).hostname,
          description: data?.description || "",
          url: url,
          image_url: data?.image_url || "",
          tags: [],
          community_id: COMMUNITY_ID,
          created_by: userData?.id || null,
          status: "active",
        });

        successCount++;
        setBulkImportStatus(prev => 
          prev.map((item, idx) => idx === i ? { ...item, status: 'done', title: data?.title } : item)
        );
      } catch (error) {
        console.error(`Failed to import ${url}:`, error);
        setBulkImportStatus(prev => 
          prev.map((item, idx) => idx === i ? { ...item, status: 'error' } : item)
        );
      }
    }

    queryClient.invalidateQueries({ queryKey: ["hub-projects"] });
    toast.success(`Imported ${successCount} of ${urls.length} projects`);
  };

  const openEditDialog = (project: any) => {
    setFormData({
      title: project.title || "",
      description: project.description || "",
      url: project.url || "",
      image_url: project.image_url || "",
      tags: project.tags || [],
    });
    setEditingProject(project);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            Portfolio
          </h1>
          <p className="text-white/60 text-sm">
            {projects?.length || 0} community projects
          </p>
        </div>
        
        {isAdmin && (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="gap-2 border-white/20 text-white hover:bg-white/10" 
              onClick={() => setIsBulkImporting(true)}
            >
              <FileText className="w-4 h-4" />
              Bulk Import
            </Button>
            <label htmlFor="csv-upload-hub">
              <Button 
                variant="outline" 
                size="sm"
                className="gap-2 border-white/20 text-white hover:bg-white/10" 
                disabled={isImporting} 
                asChild
              >
                <span>
                  {isImporting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  CSV
                </span>
              </Button>
            </label>
            <input
              id="csv-upload-hub"
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="hidden"
            />
            <Button 
              onClick={() => setIsAdding(true)} 
              size="sm"
              className="gap-2 bg-amber-400 text-black hover:bg-amber-500 font-bold"
            >
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
        )}
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 bg-white/5 animate-pulse border-2 border-white/10" />
          ))}
        </div>
      ) : projects && projects.length > 0 ? (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={projects.map(p => p.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <SortableProjectCard
                  key={project.id}
                  project={project}
                  isAdmin={isAdmin}
                  onEdit={openEditDialog}
                  onDelete={(id) => deleteProject.mutate(id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-white/20">
          <p className="text-white/50 mb-4">No projects yet</p>
          {isAdmin && (
            <Button 
              onClick={() => setIsAdding(true)} 
              className="gap-2 bg-amber-400 text-black hover:bg-amber-500 font-bold"
            >
              <Plus className="w-4 h-4" />
              Add First Project
            </Button>
          )}
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isAdding || !!editingProject} onOpenChange={(open) => {
        if (!open) {
          setIsAdding(false);
          setEditingProject(null);
          resetForm();
        }
      }}>
        <DialogContent className="bg-black/95 border-white/20 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase">
              {editingProject ? "Edit Project" : "Add Project"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* URL Fetcher - only for new projects */}
            {!editingProject && (
              <div className="space-y-2">
                <Label className="text-white/80">Fetch from URL</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="https://example.com"
                    value={urlToFetch}
                    onChange={(e) => setUrlToFetch(e.target.value)}
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <Button 
                    onClick={() => fetchMetadata()} 
                    disabled={isFetching} 
                    size="icon"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    {isFetching ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LinkIcon className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-white/80">Title *</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Project Title"
                className="bg-white/5 border-white/20 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/80">Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="What is this project about?"
                rows={3}
                className="bg-white/5 border-white/20 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/80">URL *</Label>
              <Input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                placeholder="https://project-url.com"
                className="bg-white/5 border-white/20 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/80">Image URL</Label>
              <Input
                type="url"
                value={formData.image_url}
                onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                placeholder="https://example.com/image.jpg"
                className="bg-white/5 border-white/20 text-white"
              />
              {formData.image_url && (
                <img 
                  src={formData.image_url} 
                  alt="Preview" 
                  className="w-full h-32 object-cover border border-white/20 mt-2"
                />
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-white/80">Tags (press Enter to add)</Label>
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Type tag and press Enter"
                className="bg-white/5 border-white/20 text-white"
              />
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, i) => (
                  <Badge key={i} className="bg-amber-400/20 text-amber-300 border-amber-400/30 gap-1">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="ml-1 hover:text-red-400">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={() => {
                if (editingProject) {
                  updateProject.mutate({ id: editingProject.id, ...formData });
                } else {
                  createProject.mutate(formData);
                }
              }}
              disabled={!formData.title || !formData.url || createProject.isPending || updateProject.isPending}
              className="w-full gap-2 bg-amber-400 text-black hover:bg-amber-500 font-bold"
            >
              {(createProject.isPending || updateProject.isPending) ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {editingProject ? "Update Project" : "Add Project"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Import Dialog */}
      <Dialog open={isBulkImporting} onOpenChange={(open) => {
        if (!open) {
          setIsBulkImporting(false);
          setBulkUrls("");
          setBulkImportStatus([]);
        }
      }}>
        <DialogContent className="bg-black/95 border-white/20 text-white max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase">
              Bulk Import Projects
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">Paste URLs (one per line)</Label>
              <Textarea
                value={bulkUrls}
                onChange={(e) => setBulkUrls(e.target.value)}
                placeholder={"https://project1.lovable.app\nhttps://project2.lovable.app\nhttps://project3.lovable.app"}
                rows={8}
                className="bg-white/5 border-white/20 text-white font-mono text-sm"
              />
              <p className="text-xs text-white/50">
                Each URL will be fetched for metadata (title, description, image)
              </p>
            </div>

            {bulkImportStatus.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <Label className="text-white/80">Import Progress</Label>
                {bulkImportStatus.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm p-2 bg-white/5 rounded">
                    {item.status === 'pending' && <div className="w-4 h-4 rounded-full bg-white/20" />}
                    {item.status === 'fetching' && <Loader2 className="w-4 h-4 animate-spin text-amber-400" />}
                    {item.status === 'done' && <CheckCircle className="w-4 h-4 text-green-400" />}
                    {item.status === 'error' && <AlertCircle className="w-4 h-4 text-red-400" />}
                    <span className="truncate flex-1 text-white/70">
                      {item.title || item.url}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <Button
              onClick={handleBulkImport}
              disabled={!bulkUrls.trim() || bulkImportStatus.some(s => s.status === 'fetching')}
              className="w-full gap-2 bg-amber-400 text-black hover:bg-amber-500 font-bold"
            >
              {bulkImportStatus.some(s => s.status === 'fetching') ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              Import Projects
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
