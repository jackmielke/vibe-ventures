import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import PublicNav from "@/components/PublicNav";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";

interface Project {
  id: string;
  title: string;
  description: string | null;
  url: string;
  image_url: string | null;
  tags: string[] | null;
  is_featured: boolean | null;
  display_order: number | null;
  created_at: string;
}

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

const Portfolio = () => {
  const { data: projects, isLoading, error } = useQuery({
    queryKey: ["portfolio-projects", COMMUNITY_ID],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("community_id", COMMUNITY_ID)
        .order("display_order", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Project[];
    },
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <StarCursorTrail />
      <PublicNav title="Portfolio" />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter"
            style={{ textShadow: "4px 4px 0px rgba(255,255,255,0.1)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Community Portfolio
          </motion.h1>
          <motion.p
            className="mt-6 text-xl text-white/70 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Explore projects built by our community of dreamers and builders.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-6 pb-24">
        {error ? (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-2xl text-red-400 mb-4">Error loading projects</p>
            <p className="text-white/60">{(error as Error).message}</p>
          </motion.div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-white">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-[400px] bg-white/5 animate-pulse border-4 border-white"
              />
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="border-4 border-white bg-black group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => window.open(project.url, "_blank")}
              >
                {/* Project Thumbnail */}
                <div className="relative h-48 overflow-hidden border-b-4 border-white">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/10">
                      <ExternalLink className="w-12 h-12 text-white/40" />
                    </div>
                  )}
                  {project.is_featured && (
                    <div className="absolute top-2 right-2 px-2 py-1 bg-white text-black text-xs font-black uppercase">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-accent transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-white/60 line-clamp-3">
                        {project.description}
                      </p>
                    )}
                  </div>

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-bold uppercase border border-white/30 text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-20 border-4 border-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-2xl text-white/60 font-black uppercase">
              No projects available yet.
            </p>
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Portfolio;
