import { useState, useEffect, useRef } from "react";
import { Search, X, FileText, Calendar, StickyNote, Users, Image, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface SearchResult {
  id: string;
  type: "note" | "event" | "member" | "project" | "photo";
  title: string;
  subtitle?: string;
  href: string;
}

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

export function HubSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const searchTimeout = setTimeout(async () => {
      setIsLoading(true);
      const searchResults: SearchResult[] = [];

      // Search notes
      const { data: notes } = await supabase
        .from("notes")
        .select("id, title")
        .eq("community_id", COMMUNITY_ID)
        .ilike("title", `%${query}%`)
        .limit(3);

      notes?.forEach((note) => {
        searchResults.push({
          id: note.id,
          type: "note",
          title: note.title,
          href: "/app/notes",
        });
      });

      // Search events
      const { data: events } = await supabase
        .from("events")
        .select("id, title, event_start_time")
        .eq("community_id", COMMUNITY_ID)
        .ilike("title", `%${query}%`)
        .limit(3);

      events?.forEach((event) => {
        searchResults.push({
          id: event.id,
          type: "event",
          title: event.title,
          href: "/app/events",
        });
      });

      // Search members
      const { data: members } = await supabase
        .from("users")
        .select("id, name, username")
        .or(`name.ilike.%${query}%,username.ilike.%${query}%`)
        .limit(3);

      members?.forEach((member) => {
        const displayName = member.name || member.username;
        if (displayName) {
          searchResults.push({
            id: member.id,
            type: "member",
            title: displayName,
            href: "/app/members",
          });
        }
      });

      // Search projects
      const { data: projects } = await supabase
        .from("projects")
        .select("id, title")
        .eq("community_id", COMMUNITY_ID)
        .ilike("title", `%${query}%`)
        .limit(3);

      projects?.forEach((project) => {
        searchResults.push({
          id: project.id,
          type: "project",
          title: project.title,
          href: "/app/portfolio",
        });
      });

      setResults(searchResults);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const getIcon = (type: SearchResult["type"]) => {
    switch (type) {
      case "note": return <StickyNote className="w-4 h-4" />;
      case "event": return <Calendar className="w-4 h-4" />;
      case "member": return <Users className="w-4 h-4" />;
      case "project": return <Star className="w-4 h-4" />;
      case "photo": return <Image className="w-4 h-4" />;
    }
  };

  const handleSelect = (result: SearchResult) => {
    navigate(result.href);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className="relative mb-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search notes, events, members..."
          className="w-full bg-white/5 border-2 border-white/20 text-white placeholder:text-white/40 px-12 py-3 font-medium focus:outline-none focus:border-white/50 transition-colors"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-black border-2 border-white z-50 max-h-80 overflow-y-auto"
          >
            {results.map((result) => (
              <button
                key={`${result.type}-${result.id}`}
                onClick={() => handleSelect(result)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white hover:text-black transition-colors text-left"
              >
                <span className="text-white/60 group-hover:text-black/60">{getIcon(result.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold truncate">{result.title}</p>
                  <p className="text-xs text-white/50 uppercase">{result.type}</p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && query.length >= 2 && results.length === 0 && !isLoading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black border-2 border-white/20 px-4 py-3 text-white/50 text-sm">
          No results found
        </div>
      )}
    </div>
  );
}
