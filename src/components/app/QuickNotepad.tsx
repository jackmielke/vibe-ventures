import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, FileText, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

interface Note {
  id: string;
  title: string;
  content: string | null;
  updated_at: string;
}

export function QuickNotepad() {
  const queryClient = useQueryClient();
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Fetch notes
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes-quick", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notes")
        .select("id, title, content, updated_at")
        .eq("community_id", COMMUNITY_ID)
        .order("updated_at", { ascending: false })
        .limit(20);

      if (error) throw error;
      return data as Note[];
    },
  });

  // Set initial note (most recently updated)
  useEffect(() => {
    if (notes.length > 0 && !selectedNoteId) {
      const firstNote = notes[0];
      setSelectedNoteId(firstNote.id);
      setContent(firstNote.content || "");
    }
  }, [notes, selectedNoteId]);

  // Get selected note
  const selectedNote = notes.find(n => n.id === selectedNoteId);

  // Update note mutation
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
      setHasUnsavedChanges(false);
      toast.success("Note saved");
    },
    onError: (error) => {
      toast.error("Failed to save: " + error.message);
    },
  });

  // Handle content change
  const handleContentChange = (value: string) => {
    setContent(value);
    setHasUnsavedChanges(true);
  };

  // Handle save
  const handleSave = () => {
    if (selectedNoteId && hasUnsavedChanges) {
      updateMutation.mutate({ id: selectedNoteId, content });
    }
  };

  // Handle note selection
  const handleSelectNote = (note: Note) => {
    // Save current note if there are unsaved changes
    if (selectedNoteId && hasUnsavedChanges) {
      updateMutation.mutate({ id: selectedNoteId, content });
    }
    setSelectedNoteId(note.id);
    setContent(note.content || "");
    setHasUnsavedChanges(false);
  };

  // Auto-save on blur
  const handleBlur = () => {
    if (hasUnsavedChanges && selectedNoteId) {
      updateMutation.mutate({ id: selectedNoteId, content });
    }
  };

  if (isLoading) {
    return (
      <div className="border-4 border-white bg-black">
        <div className="p-4 border-b-4 border-white bg-amber-400">
          <div className="h-6 w-32 bg-black/20 animate-pulse" />
        </div>
        <div className="p-4 h-48 bg-white/5 animate-pulse" />
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="border-4 border-white bg-black">
        <div className="p-4 border-b-4 border-white bg-amber-400 text-black">
          <span className="font-black uppercase text-sm">Notepad</span>
        </div>
        <div className="p-8 text-center">
          <FileText className="w-8 h-8 mx-auto mb-3 text-white/30" />
          <p className="text-white/50 text-sm">No notes yet. Create one in Notes!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-4 border-white bg-black">
      {/* Header with dropdown */}
      <div className="flex items-center justify-between p-3 md:p-4 border-b-4 border-white bg-amber-400 text-black">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 font-black uppercase text-sm md:text-base hover:opacity-80 transition-opacity focus:outline-none">
            <FileText className="w-4 h-4" />
            <span className="truncate max-w-[150px] md:max-w-[250px]">
              {selectedNote?.title || "Select Note"}
            </span>
            <ChevronDown className="w-4 h-4 flex-shrink-0" />
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            align="start" 
            className="w-64 bg-black border-2 border-white max-h-64 overflow-y-auto z-50"
          >
            {notes.map(note => (
              <DropdownMenuItem
                key={note.id}
                onClick={() => handleSelectNote(note)}
                className={`cursor-pointer font-bold text-sm py-2 ${
                  note.id === selectedNoteId 
                    ? "bg-amber-400 text-black" 
                    : "text-white hover:bg-white/10"
                }`}
              >
                <span className="truncate">{note.title}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Save button */}
        <button
          onClick={handleSave}
          disabled={!hasUnsavedChanges || updateMutation.isPending}
          className={`flex items-center gap-1 px-3 py-1 text-xs font-black uppercase transition-all ${
            hasUnsavedChanges 
              ? "bg-black text-amber-400 hover:bg-black/80" 
              : "bg-black/20 text-black/50 cursor-not-allowed"
          }`}
        >
          {updateMutation.isPending ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <Save className="w-3 h-3" />
          )}
          Save
        </button>
      </div>

      {/* Content area */}
      <div className="relative">
        <Textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          onBlur={handleBlur}
          placeholder="Start typing..."
          className="min-h-[200px] md:min-h-[250px] bg-white/5 border-0 text-white resize-none rounded-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-4 text-sm leading-relaxed"
        />
        
        {/* Unsaved indicator */}
        {hasUnsavedChanges && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-amber-400/20 text-amber-400 text-[10px] font-bold uppercase">
            Unsaved
          </div>
        )}
      </div>
    </div>
  );
}
