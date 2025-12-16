import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, MapPin, Calendar, ExternalLink, Upload, X, Image } from "lucide-react";

interface Residency {
  id: string;
  name: string;
  location: string;
  country: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  description: string | null;
  gradient_from: string | null;
  gradient_to: string | null;
  external_url: string | null;
  internal_path: string | null;
  is_visible: boolean;
  display_order: number | null;
  background_image_url: string | null;
}

const ResidenciesManager = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResidency, setEditingResidency] = useState<Residency | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    country: "",
    start_date: "",
    end_date: "",
    status: "upcoming",
    description: "",
    gradient_from: "#06b6d4",
    gradient_to: "#0891b2",
    external_url: "",
    internal_path: "",
    is_visible: true,
    display_order: 0,
    background_image_url: "",
  });

  const { data: residencies, isLoading } = useQuery({
    queryKey: ["admin-residencies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("residencies")
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      return data as Residency[];
    },
  });

  const uploadImage = useCallback(async (file: File): Promise<string | null> => {
    try {
      setIsUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `residency-bg-${Date.now()}.${fileExt}`;
      const filePath = `residencies/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('gallery-photos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('gallery-photos')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
      return null;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(f => f.type.startsWith('image/') || f.type === 'image/gif');
    
    if (imageFile) {
      const url = await uploadImage(imageFile);
      if (url) {
        setFormData(prev => ({ ...prev, background_image_url: url }));
        toast.success('Background image uploaded');
      }
    }
  }, [uploadImage]);

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadImage(file);
      if (url) {
        setFormData(prev => ({ ...prev, background_image_url: url }));
        toast.success('Background image uploaded');
      }
    }
  }, [uploadImage]);

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const { error } = await supabase.from("residencies").insert({
        name: data.name,
        location: data.location,
        country: data.country || null,
        start_date: data.start_date || null,
        end_date: data.end_date || null,
        status: data.status,
        description: data.description || null,
        gradient_from: data.gradient_from,
        gradient_to: data.gradient_to,
        external_url: data.external_url || null,
        internal_path: data.internal_path || null,
        is_visible: data.is_visible,
        display_order: data.display_order,
        background_image_url: data.background_image_url || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-residencies"] });
      queryClient.invalidateQueries({ queryKey: ["residencies"] });
      toast.success("Residency created");
      resetForm();
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to create residency"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
      const { error } = await supabase.from("residencies").update({
        name: data.name,
        location: data.location,
        country: data.country || null,
        start_date: data.start_date || null,
        end_date: data.end_date || null,
        status: data.status,
        description: data.description || null,
        gradient_from: data.gradient_from,
        gradient_to: data.gradient_to,
        external_url: data.external_url || null,
        internal_path: data.internal_path || null,
        is_visible: data.is_visible,
        display_order: data.display_order,
        background_image_url: data.background_image_url || null,
      }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-residencies"] });
      queryClient.invalidateQueries({ queryKey: ["residencies"] });
      toast.success("Residency updated");
      resetForm();
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to update residency"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("residencies").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-residencies"] });
      queryClient.invalidateQueries({ queryKey: ["residencies"] });
      toast.success("Residency deleted");
    },
    onError: () => toast.error("Failed to delete residency"),
  });

  const resetForm = () => {
    setFormData({
      name: "",
      location: "",
      country: "",
      start_date: "",
      end_date: "",
      status: "upcoming",
      description: "",
      gradient_from: "#06b6d4",
      gradient_to: "#0891b2",
      external_url: "",
      internal_path: "",
      is_visible: true,
      display_order: 0,
      background_image_url: "",
    });
    setEditingResidency(null);
  };

  const openEditDialog = (residency: Residency) => {
    setEditingResidency(residency);
    setFormData({
      name: residency.name,
      location: residency.location,
      country: residency.country || "",
      start_date: residency.start_date || "",
      end_date: residency.end_date || "",
      status: residency.status,
      description: residency.description || "",
      gradient_from: residency.gradient_from || "#06b6d4",
      gradient_to: residency.gradient_to || "#0891b2",
      external_url: residency.external_url || "",
      internal_path: residency.internal_path || "",
      is_visible: residency.is_visible,
      display_order: residency.display_order || 0,
      background_image_url: residency.background_image_url || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingResidency) {
      updateMutation.mutate({ id: editingResidency.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-secondary text-black";
      case "upcoming": return "bg-primary text-white";
      case "partner": return "bg-emerald-500 text-white";
      case "scouting": return "bg-amber-500 text-white";
      default: return "bg-zinc-500 text-white";
    }
  };

  if (isLoading) {
    return <div className="text-zinc-400">Loading residencies...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white uppercase tracking-tight">Residencies</h2>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Add Residency
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-900 border-zinc-800">
            <DialogHeader>
              <DialogTitle className="text-white">{editingResidency ? "Edit Residency" : "Add Residency"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-zinc-300">Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <div>
                  <Label className="text-zinc-300">Location *</Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-zinc-300">Country</Label>
                  <Input
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <div>
                  <Label className="text-zinc-300">Start Date</Label>
                  <Input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
                <div>
                  <Label className="text-zinc-300">End Date</Label>
                  <Input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-zinc-300">Status</Label>
                  <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="partner">Partner Event</SelectItem>
                      <SelectItem value="scouting">Scouting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-zinc-300">Display Order</Label>
                  <Input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
              </div>

              <div>
                <Label className="text-zinc-300">Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  rows={3}
                />
              </div>

              {/* Background Image Upload */}
              <div>
                <Label className="text-zinc-300">Background Image (supports GIFs)</Label>
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`mt-2 relative border-2 border-dashed rounded-lg transition-colors ${
                    isDragging 
                      ? 'border-primary bg-primary/10' 
                      : 'border-zinc-700 hover:border-zinc-600'
                  }`}
                >
                  {formData.background_image_url ? (
                    <div className="relative">
                      <img 
                        src={formData.background_image_url} 
                        alt="Background preview" 
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        className="absolute top-2 right-2"
                        onClick={() => setFormData({ ...formData, background_image_url: "" })}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-32 cursor-pointer">
                      <input
                        type="file"
                        accept="image/*,.gif"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      {isUploading ? (
                        <div className="text-zinc-400">Uploading...</div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-zinc-500 mb-2" />
                          <span className="text-sm text-zinc-400">
                            Drag & drop or click to upload
                          </span>
                          <span className="text-xs text-zinc-500 mt-1">
                            Supports images and GIFs
                          </span>
                        </>
                      )}
                    </label>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-zinc-300">Gradient From</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={formData.gradient_from}
                      onChange={(e) => setFormData({ ...formData, gradient_from: e.target.value })}
                      className="w-12 h-10 p-1 bg-zinc-800 border-zinc-700"
                    />
                    <Input
                      value={formData.gradient_from}
                      onChange={(e) => setFormData({ ...formData, gradient_from: e.target.value })}
                      className="bg-zinc-800 border-zinc-700 text-white flex-1"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-zinc-300">Gradient To</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={formData.gradient_to}
                      onChange={(e) => setFormData({ ...formData, gradient_to: e.target.value })}
                      className="w-12 h-10 p-1 bg-zinc-800 border-zinc-700"
                    />
                    <Input
                      value={formData.gradient_to}
                      onChange={(e) => setFormData({ ...formData, gradient_to: e.target.value })}
                      className="bg-zinc-800 border-zinc-700 text-white flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-zinc-300">Internal Path (e.g., /thailand)</Label>
                  <Input
                    value={formData.internal_path}
                    onChange={(e) => setFormData({ ...formData, internal_path: e.target.value })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                    placeholder="/thailand"
                  />
                </div>
                <div>
                  <Label className="text-zinc-300">External URL</Label>
                  <Input
                    value={formData.external_url}
                    onChange={(e) => setFormData({ ...formData, external_url: e.target.value })}
                    className="bg-zinc-800 border-zinc-700 text-white"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.is_visible}
                  onCheckedChange={(v) => setFormData({ ...formData, is_visible: v })}
                />
                <Label className="text-zinc-300">Visible on homepage</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => { setIsDialogOpen(false); resetForm(); }}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  {editingResidency ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {residencies?.map((residency) => (
          <div
            key={residency.id}
            className="border border-zinc-800 bg-zinc-900/50 rounded-lg overflow-hidden"
          >
            <div
              className="p-4 relative"
              style={{
                background: residency.background_image_url 
                  ? `url(${residency.background_image_url}) center/cover` 
                  : `linear-gradient(135deg, ${residency.gradient_from}, ${residency.gradient_to})`
              }}
            >
              {residency.background_image_url && (
                <div className="absolute inset-0 bg-black/40" />
              )}
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <span className={`inline-block px-2 py-1 text-xs font-bold uppercase rounded mb-2 ${getStatusColor(residency.status)}`}>
                    {residency.status}
                  </span>
                  <h3 className="text-2xl font-black text-white uppercase">{residency.name}</h3>
                  <div className="flex items-center gap-4 text-white/80 text-sm mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {residency.location}
                    </span>
                    {residency.start_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {residency.start_date}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="text-white hover:bg-white/20" onClick={() => openEditDialog(residency)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-white hover:bg-red-500/20" onClick={() => deleteMutation.mutate(residency.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-zinc-400 text-sm mb-2">{residency.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                <span>Order: {residency.display_order}</span>
                <span>{residency.is_visible ? "✓ Visible" : "Hidden"}</span>
                {residency.internal_path && <span>Path: {residency.internal_path}</span>}
                {residency.background_image_url && (
                  <span className="flex items-center gap-1 text-primary">
                    <Image className="w-3 h-3" /> Has background
                  </span>
                )}
                {residency.external_url && (
                  <a href={residency.external_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                    <ExternalLink className="w-3 h-3" /> External Link
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResidenciesManager;
