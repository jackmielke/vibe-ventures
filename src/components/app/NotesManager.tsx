import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Pin, 
  Trash2, 
  X, 
  Tag,
  FileText,
  Search,
  Link,
  Loader2,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface GranolaPreview {
  title: string;
  description: string;
  content: string;
  source_url: string;
}

interface Note {
  id: string;
  title: string;
  content: string | null;
  tags: string[];
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
}

export function NotesManager() {
  const queryClient = useQueryClient();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editTags, setEditTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState<string | null>(null);
  
  // Granola import state
  const [showGranolaImport, setShowGranolaImport] = useState(false);
  const [granolaUrl, setGranolaUrl] = useState("");
  const [granolaPreview, setGranolaPreview] = useState<GranolaPreview | null>(null);
  const [isFetchingGranola, setIsFetchingGranola] = useState(false);

  // Fetch notes
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .order("is_pinned", { ascending: false })
        .order("updated_at", { ascending: false });

      if (error) throw error;
      return data as Note[];
    },
  });

  // Get all unique tags
  const allTags = [...new Set(notes.flatMap(n => n.tags || []))];

  // Filter notes
  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.content?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    const matchesTag = !filterTag || note.tags?.includes(filterTag);
    return matchesSearch && matchesTag;
  });

  // Create note mutation
  const createMutation = useMutation({
    mutationFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("Not authenticated");

      const { data: userProfile } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", userData.user.id)
        .single();

      if (!userProfile) throw new Error("User profile not found");

      const { data, error } = await supabase
        .from("notes")
        .insert({
          community_id: COMMUNITY_ID,
          created_by: userProfile.id,
          title: "Untitled",
          content: "",
          tags: [],
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setSelectedNote(data);
      setEditTitle(data.title);
      setEditContent(data.content || "");
      setEditTags(data.tags || []);
      setIsEditing(true);
      toast.success("Note created");
    },
    onError: (error) => {
      toast.error("Failed to create note: " + error.message);
    },
  });

  // Update note mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Note> }) => {
      const { error } = await supabase
        .from("notes")
        .update(updates)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  // Delete note mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("notes")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setSelectedNote(null);
      setIsEditing(false);
      toast.success("Note deleted");
    },
    onError: (error) => {
      toast.error("Failed to delete note: " + error.message);
    },
  });

  // Save current note
  const handleSave = () => {
    if (!selectedNote) return;
    
    updateMutation.mutate({
      id: selectedNote.id,
      updates: {
        title: editTitle || "Untitled",
        content: editContent,
        tags: editTags,
      },
    });
    setIsEditing(false);
    toast.success("Note saved");
  };

  // Toggle pin
  const handleTogglePin = (note: Note) => {
    updateMutation.mutate({
      id: note.id,
      updates: { is_pinned: !note.is_pinned },
    });
  };

  // Add tag
  const handleAddTag = () => {
    if (newTag.trim() && !editTags.includes(newTag.trim())) {
      setEditTags([...editTags, newTag.trim()]);
      setNewTag("");
    }
  };

  // Remove tag
  const handleRemoveTag = (tag: string) => {
    setEditTags(editTags.filter(t => t !== tag));
  };

  // Open note for viewing/editing
  const openNote = (note: Note) => {
    setSelectedNote(note);
    setEditTitle(note.title);
    setEditContent(note.content || "");
    setEditTags(note.tags || []);
    setIsEditing(false);
  };

  // Fetch Granola notes
  const handleFetchGranola = async () => {
    if (!granolaUrl.trim()) {
      toast.error("Please enter a Granola link");
      return;
    }

    setIsFetchingGranola(true);
    setGranolaPreview(null);

    try {
      const { data, error } = await supabase.functions.invoke('scrape-granola', {
        body: { url: granolaUrl.trim() }
      });

      if (error) throw error;
      if (!data.success) throw new Error(data.error || "Failed to fetch Granola notes");

      setGranolaPreview(data);
      toast.success("Granola notes fetched!");
    } catch (error: any) {
      console.error("Granola fetch error:", error);
      toast.error(error.message || "Failed to fetch Granola notes");
    } finally {
      setIsFetchingGranola(false);
    }
  };

  // Import Granola notes as a new note
  const handleImportGranola = async () => {
    if (!granolaPreview) return;

    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("Not authenticated");

      const { data: userProfile } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", userData.user.id)
        .single();

      if (!userProfile) throw new Error("User profile not found");

      const { data, error } = await supabase
        .from("notes")
        .insert({
          community_id: COMMUNITY_ID,
          created_by: userProfile.id,
          title: granolaPreview.title || "Granola Notes",
          content: granolaPreview.content || granolaPreview.description,
          tags: ["granola", "meeting-notes"],
        })
        .select()
        .single();

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setShowGranolaImport(false);
      setGranolaUrl("");
      setGranolaPreview(null);
      toast.success("Granola notes imported!");
      
      // Open the new note
      openNote(data);
    } catch (error: any) {
      toast.error("Failed to import: " + error.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-black uppercase tracking-tight">Notes</h2>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowGranolaImport(true)}
            variant="outline"
            className="border-2 border-amber-400 text-amber-400 font-bold hover:bg-amber-400/10"
          >
            <Link className="w-4 h-4 mr-2" />
            Import Granola
          </Button>
          <Button
            onClick={() => createMutation.mutate()}
            disabled={createMutation.isPending}
            className="bg-cyan-400 text-black border-2 border-black font-bold hover:bg-cyan-300"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Note
          </Button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/5 border-white/20 text-white"
          />
        </div>
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filterTag === null ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterTag(null)}
              className={filterTag === null ? "bg-cyan-400 text-black" : "border-white/20 text-white/70"}
            >
              All
            </Button>
            {allTags.slice(0, 5).map(tag => (
              <Button
                key={tag}
                variant={filterTag === tag ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterTag(filterTag === tag ? null : tag)}
                className={filterTag === tag ? "bg-cyan-400 text-black" : "border-white/20 text-white/70"}
              >
                {tag}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Notes Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-40 bg-white/5 animate-pulse rounded" />
          ))}
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 mx-auto mb-4 text-white/20" />
          <p className="text-white/50">No notes yet. Create your first note!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map(note => (
            <div
              key={note.id}
              onClick={() => openNote(note)}
              className="group relative cursor-pointer"
            >
              {/* Shadow */}
              <div className="absolute inset-0 bg-black translate-x-1 translate-y-1" />
              
              {/* Card */}
              <div className={`relative border-2 border-black p-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 ${
                note.is_pinned ? 'bg-amber-400 text-black' : 'bg-white/10 text-white'
              }`}>
                {/* Pin indicator */}
                {note.is_pinned && (
                  <Pin className="absolute top-2 right-2 w-4 h-4" />
                )}
                
                {/* Title */}
                <h3 className="font-bold text-sm mb-2 line-clamp-1">{note.title}</h3>
                
                {/* Content preview */}
                <p className={`text-xs line-clamp-3 mb-3 ${note.is_pinned ? 'text-black/70' : 'text-white/60'}`}>
                  {note.content || "No content"}
                </p>
                
                {/* Tags */}
                {note.tags && note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {note.tags.slice(0, 3).map(tag => (
                      <Badge 
                        key={tag} 
                        variant="outline" 
                        className={`text-[10px] ${note.is_pinned ? 'border-black/40 text-black/70' : 'border-white/20 text-white/50'}`}
                      >
                        {tag}
                      </Badge>
                    ))}
                    {note.tags.length > 3 && (
                      <Badge variant="outline" className={`text-[10px] ${note.is_pinned ? 'border-black/40 text-black/70' : 'border-white/20 text-white/50'}`}>
                        +{note.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Note Editor Dialog */}
      <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
        <DialogContent className="bg-black border-2 border-white text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white font-black uppercase">
              {isEditing ? "Edit Note" : "View Note"}
            </DialogTitle>
          </DialogHeader>

          {selectedNote && (
            <div className="space-y-4 pt-4">
              {/* Title */}
              {isEditing ? (
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Note title"
                  className="text-lg font-bold bg-white/5 border-white/20 text-white"
                />
              ) : (
                <h3 className="text-xl font-bold">{selectedNote.title}</h3>
              )}

              {/* Content */}
              {isEditing ? (
                <Textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Write your note here..."
                  className="min-h-[200px] bg-white/5 border-white/20 text-white resize-none"
                />
              ) : (
                <div className="min-h-[200px] p-4 bg-white/5 border border-white/20 rounded whitespace-pre-wrap">
                  {selectedNote.content || "No content"}
                </div>
              )}

              {/* Tags */}
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-white/70 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {editTags.map(tag => (
                    <Badge 
                      key={tag} 
                      variant="outline" 
                      className="border-cyan-400/50 text-cyan-400"
                    >
                      {tag}
                      {isEditing && (
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-1 hover:text-red-400"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </Badge>
                  ))}
                </div>
                {isEditing && (
                  <div className="flex gap-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                      placeholder="Add tag..."
                      className="flex-1 bg-white/5 border-white/20 text-white text-sm"
                    />
                    <Button
                      onClick={handleAddTag}
                      size="sm"
                      variant="outline"
                      className="border-white/20 text-white"
                    >
                      Add
                    </Button>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {isEditing ? (
                  <>
                    <Button
                      onClick={handleSave}
                      className="bg-cyan-400 text-black font-bold hover:bg-cyan-300"
                    >
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      className="border-white/20 text-white"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="bg-cyan-400 text-black font-bold hover:bg-cyan-300"
                  >
                    Edit
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => handleTogglePin(selectedNote)}
                  className={`border-white/20 ${selectedNote.is_pinned ? 'text-amber-400' : 'text-white'}`}
                >
                  <Pin className="w-4 h-4 mr-2" />
                  {selectedNote.is_pinned ? "Unpin" : "Pin"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => deleteMutation.mutate(selectedNote.id)}
                  className="border-red-500/50 text-red-400 hover:bg-red-500/10 ml-auto"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Granola Import Dialog */}
      <Dialog open={showGranolaImport} onOpenChange={setShowGranolaImport}>
        <DialogContent className="bg-black border-2 border-amber-400 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-amber-400 font-black uppercase flex items-center gap-2">
              <Link className="w-5 h-5" />
              Import from Granola
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <p className="text-white/70 text-sm">
              Paste a Granola share link to preview and import meeting notes.
            </p>

            {/* URL Input */}
            <div className="flex gap-2">
              <Input
                value={granolaUrl}
                onChange={(e) => setGranolaUrl(e.target.value)}
                placeholder="https://share.granola.ai/..."
                className="flex-1 bg-white/5 border-white/20 text-white"
                onKeyDown={(e) => e.key === "Enter" && handleFetchGranola()}
              />
              <Button
                onClick={handleFetchGranola}
                disabled={isFetchingGranola || !granolaUrl.trim()}
                className="bg-amber-400 text-black font-bold hover:bg-amber-300"
              >
                {isFetchingGranola ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Fetch"
                )}
              </Button>
            </div>

            {/* Preview */}
            {granolaPreview && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg">{granolaPreview.title}</h3>
                    {granolaPreview.description && (
                      <p className="text-white/60 text-sm mt-1">{granolaPreview.description}</p>
                    )}
                  </div>
                  <a
                    href={granolaPreview.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Content Preview */}
                {granolaPreview.content && (
                  <div className="bg-white/5 border border-white/10 rounded p-4 max-h-64 overflow-y-auto">
                    <p className="text-sm text-white/80 whitespace-pre-wrap">
                      {granolaPreview.content.slice(0, 1000)}
                      {granolaPreview.content.length > 1000 && "..."}
                    </p>
                  </div>
                )}

                {/* Import Action */}
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowGranolaImport(false);
                      setGranolaUrl("");
                      setGranolaPreview(null);
                    }}
                    className="border-white/20 text-white"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleImportGranola}
                    className="bg-amber-400 text-black font-bold hover:bg-amber-300"
                  >
                    Import as Note
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
