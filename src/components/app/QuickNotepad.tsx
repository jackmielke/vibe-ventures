import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, FileText, Plus, Star, Loader2, Search, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface Note {
  id: string;
  title: string;
  content: string | null;
  updated_at: string;
  is_pinned: boolean | null;
}

export function QuickNotepad() {
  const queryClient = useQueryClient();
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const newNoteInputRef = useRef<HTMLInputElement>(null);

  // Fetch notes
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes-quick", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notes")
        .select("id, title, content, updated_at, is_pinned")
        .eq("community_id", COMMUNITY_ID)
        .order("is_pinned", { ascending: false, nullsFirst: false })
        .order("updated_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      return data as Note[];
    },
  });

  // Set initial note (first pinned or most recently updated)
  useEffect(() => {
    if (notes.length > 0 && !selectedNoteId) {
      const firstNote = notes[0];
      setSelectedNoteId(firstNote.id);
      setContent(firstNote.content || "");
    }
  }, [notes, selectedNoteId]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Get selected note
  const selectedNote = notes.find(n => n.id === selectedNoteId);

  // Update note mutation (for content)
  const updateMutation = useMutation({
    mutationFn: async ({ id, content }: { id: string; content: string }) => {
      const { error } = await supabase
        .from("notes")
        .update({ content, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes-quick"] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      toast.error("Failed to save: " + error.message);
    },
  });

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation({
    mutationFn: async ({ id, is_pinned }: { id: string; is_pinned: boolean }) => {
      const { error } = await supabase
        .from("notes")
        .update({ is_pinned, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes-quick"] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      toast.error("Failed to update: " + error.message);
    },
  });

  // Create note mutation
  const createMutation = useMutation({
    mutationFn: async (title: string) => {
      const { data, error } = await supabase
        .from("notes")
        .insert({
          title: title || "Untitled",
          content: "",
          community_id: COMMUNITY_ID,
          is_pinned: false,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["notes-quick"] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setSelectedNoteId(data.id);
      setContent("");
      setIsDropdownOpen(false);
      setIsCreateDialogOpen(false);
      setNewNoteTitle("");
      toast.success("New note created");
    },
    onError: (error) => {
      toast.error("Failed to create note: " + error.message);
    },
  });

  // Handle create note button click
  const handleCreateNoteClick = () => {
    setIsCreateDialogOpen(true);
  };

  // Handle create note confirmation
  const handleCreateNoteConfirm = () => {
    if (newNoteTitle.trim()) {
      createMutation.mutate(newNoteTitle.trim());
    } else {
      createMutation.mutate("Untitled");
    }
  };

  // Focus input when dialog opens
  useEffect(() => {
    if (isCreateDialogOpen && newNoteInputRef.current) {
      setTimeout(() => {
        newNoteInputRef.current?.focus();
      }, 100);
    }
  }, [isCreateDialogOpen]);

  // Auto-save with debounce
  const handleContentChange = (value: string) => {
    setContent(value);
    
    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    // Set new timeout for auto-save (1 second debounce)
    saveTimeoutRef.current = setTimeout(() => {
      if (selectedNoteId) {
        updateMutation.mutate({ id: selectedNoteId, content: value });
      }
    }, 1000);
  };

  // Handle note selection
  const handleSelectNote = (note: Note) => {
    // Save current note immediately if there are changes
    if (selectedNoteId && content !== (selectedNote?.content || "")) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      updateMutation.mutate({ id: selectedNoteId, content });
    }
    setSelectedNoteId(note.id);
    setContent(note.content || "");
    setIsDropdownOpen(false);
    setSearchQuery("");
  };

  // Handle favorite toggle
  const handleToggleFavorite = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    toggleFavoriteMutation.mutate({ id: note.id, is_pinned: !note.is_pinned });
  };

  // Filter notes based on search and favorites
  const filteredNotes = notes.filter(note => {
    const matchesSearch = searchQuery === "" || 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.content?.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFavorites = !showFavoritesOnly || note.is_pinned;
    return matchesSearch && matchesFavorites;
  });

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="border-4 border-white/30 bg-black/40 backdrop-blur-sm">
        <div className="p-4 border-b-4 border-white bg-amber-400">
          <div className="h-6 w-32 bg-black/20 animate-pulse" />
        </div>
        <div className="p-4 h-48 bg-white/5 animate-pulse" />
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="border-4 border-white/30 bg-black/40 backdrop-blur-sm">
        <div className="flex items-center justify-between p-3 md:p-4 border-b-4 border-white bg-amber-400 text-black">
          <span className="font-black uppercase text-sm">Notepad</span>
          <button
            onClick={handleCreateNoteClick}
            disabled={createMutation.isPending}
            className="flex items-center gap-1 px-3 py-1 text-xs font-black uppercase bg-black text-amber-400 hover:bg-black/80 transition-all"
          >
            {createMutation.isPending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Plus className="w-3 h-3" />
            )}
            New
          </button>
        </div>
        <div className="p-8 text-center">
          <FileText className="w-8 h-8 mx-auto mb-3 text-white/30" />
          <p className="text-white/50 text-sm">No notes yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-4 border-white/30 bg-black/40 backdrop-blur-sm">
      {/* Header with dropdown */}
        <div className="flex items-center justify-between p-3 md:p-4 border-b-4 border-white/30 bg-amber-400/90 text-black">
        <div className="relative flex-1" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 font-black uppercase text-sm md:text-base hover:opacity-80 transition-opacity focus:outline-none"
          >
            <FileText className="w-4 h-4" />
            <span className="truncate max-w-[150px] md:max-w-[250px]">
              {selectedNote?.title || "Select Note"}
            </span>
            {selectedNote?.is_pinned && <Star className="w-3 h-3 fill-current" />}
            <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Custom dropdown */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-black border-4 border-white z-50 max-h-80 overflow-hidden flex flex-col">
              {/* Search and filter bar */}
              <div className="p-2 border-b-2 border-white/20 space-y-2">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes..."
                    className="pl-8 h-8 bg-white/10 border-white/20 text-white text-sm placeholder:text-white/40"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className={`flex items-center gap-1 px-2 py-1 text-xs font-bold uppercase transition-all ${
                    showFavoritesOnly 
                      ? "bg-amber-400 text-black" 
                      : "bg-white/10 text-white/70 hover:bg-white/20"
                  }`}
                >
                  <Star className={`w-3 h-3 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                  Favorites
                </button>
              </div>

              {/* Notes list */}
              <div className="overflow-y-auto flex-1">
                {filteredNotes.length === 0 ? (
                  <div className="p-4 text-center text-white/50 text-sm">
                    No notes found
                  </div>
                ) : (
                  filteredNotes.map(note => (
                    <div
                      key={note.id}
                      onClick={() => handleSelectNote(note)}
                      className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors ${
                        note.id === selectedNoteId 
                          ? "bg-amber-400 text-black" 
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      <GripVertical className="w-3 h-3 opacity-30 flex-shrink-0" />
                      <span className="truncate flex-1 font-bold text-sm">{note.title}</span>
                      <button
                        onClick={(e) => handleToggleFavorite(e, note)}
                        className={`p-1 transition-opacity hover:opacity-100 ${
                          note.is_pinned ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        <Star className={`w-3 h-3 ${note.is_pinned ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* New note button */}
        <button
          onClick={handleCreateNoteClick}
          disabled={createMutation.isPending}
          className="flex items-center gap-1 px-3 py-1 text-xs font-black uppercase bg-black text-amber-400 hover:bg-black/80 transition-all"
        >
          {createMutation.isPending ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <Plus className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Create Note Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-black border-4 border-white text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase text-white">
              New Note
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Give your note a name to get started
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              ref={newNoteInputRef}
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleCreateNoteConfirm();
                }
              }}
              placeholder="Note name..."
              className="bg-white/10 border-white/30 text-white placeholder:text-white/40 focus:border-amber-400"
              autoFocus
            />
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsCreateDialogOpen(false);
                setNewNoteTitle("");
              }}
              className="border-white/30 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateNoteConfirm}
              disabled={createMutation.isPending}
              className="bg-amber-400 text-black hover:bg-amber-500 font-black uppercase"
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Creating...
                </>
              ) : (
                "Create Note"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Content area */}
      <div className="relative">
        <Textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Start typing..."
          className="min-h-[200px] md:min-h-[250px] bg-transparent border-0 text-white resize-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-4 text-sm leading-relaxed"
        />
        
        {/* Auto-save indicator */}
        {updateMutation.isPending && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-white/10 text-white/50 text-[10px] font-bold uppercase flex items-center gap-1">
            <Loader2 className="w-2 h-2 animate-spin" />
            Saving
          </div>
        )}
      </div>
    </div>
  );
}
