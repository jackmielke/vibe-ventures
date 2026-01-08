import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, BookOpen, Star, Globe, StickyNote, GitBranch, Shield, MapPin, Folder, FolderOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { QuickNotepad } from "./QuickNotepad";
import { HubGreeting } from "./HubGreeting";
import { HubSearch } from "./HubSearch";
import { UpcomingEvents } from "./UpcomingEvents";
import { useIsMobile } from "@/hooks/use-mobile";
interface AppTile {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  bgColor: string;
  textColor: string;
  hoverBgColor: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Members & profiles",
    icon: <Users className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/members",
    bgColor: "bg-cyan-400",
    textColor: "text-black",
    hoverBgColor: "bg-cyan-500"
  },
  {
    id: "applications",
    name: "Apps",
    description: "Review submissions",
    icon: <FileText className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/applications",
    bgColor: "bg-purple-400",
    textColor: "text-black",
    hoverBgColor: "bg-purple-500"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/events",
    bgColor: "bg-orange-400",
    textColor: "text-black",
    hoverBgColor: "bg-orange-500"
  },
  {
    id: "notes",
    name: "Notes",
    description: "Ideas & docs",
    icon: <StickyNote className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/notes",
    bgColor: "bg-yellow-400",
    textColor: "text-black",
    hoverBgColor: "bg-yellow-500"
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & media",
    icon: <Image className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/gallery",
    bgColor: "bg-pink-400",
    textColor: "text-black",
    hoverBgColor: "bg-pink-500"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/blog",
    bgColor: "bg-blue-400",
    textColor: "text-black",
    hoverBgColor: "bg-blue-500"
  },
  {
    id: "analytics",
    name: "Stats",
    description: "Insights & reports",
    icon: <BarChart3 className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/analytics",
    bgColor: "bg-lime-400",
    textColor: "text-black",
    hoverBgColor: "bg-lime-500"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/portfolio",
    bgColor: "bg-amber-400",
    textColor: "text-black",
    hoverBgColor: "bg-amber-500"
  },
  {
    id: "journey",
    name: "Journey",
    description: "Our story timeline",
    icon: <GitBranch className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/journey",
    bgColor: "bg-emerald-400",
    textColor: "text-black",
    hoverBgColor: "bg-emerald-500"
  },
  {
    id: "residencies",
    name: "Residencies",
    description: "Manage locations",
    icon: <MapPin className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/residencies",
    bgColor: "bg-teal-400",
    textColor: "text-black",
    hoverBgColor: "bg-teal-500"
  },
  {
    id: "admin",
    name: "Admin",
    description: "Roles & config",
    icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/admin",
    bgColor: "bg-red-400",
    textColor: "text-black",
    hoverBgColor: "bg-red-500"
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub config",
    icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/settings",
    bgColor: "bg-white",
    textColor: "text-black",
    hoverBgColor: "bg-gray-100"
  },
  {
    id: "communities",
    name: "Hubs",
    description: "All residencies",
    icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/communities",
    bgColor: "bg-violet-400",
    textColor: "text-black",
    hoverBgColor: "bg-violet-500"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05
    }
  }
};

const tileVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 500,
      damping: 30
    }
  }
};

export function VibeHubHome() {
  const isMobile = useIsMobile();
  
  // On mobile: separate into primary (7 apps) + folder with rest
  // On desktop: show all apps directly
  const primaryApps = isMobile ? apps.slice(0, 7) : apps;
  const secondaryApps = isMobile ? apps.slice(7) : [];

  return (
    <div className="w-full space-y-4 md:space-y-6">
      <style>{`
        .group:hover [data-hover-bg="bg-cyan-500"] { background-color: rgb(6 182 212) !important; }
        .group:hover [data-hover-bg="bg-purple-500"] { background-color: rgb(168 85 247) !important; }
        .group:hover [data-hover-bg="bg-orange-500"] { background-color: rgb(249 115 22) !important; }
        .group:hover [data-hover-bg="bg-yellow-500"] { background-color: rgb(234 179 8) !important; }
        .group:hover [data-hover-bg="bg-pink-500"] { background-color: rgb(236 72 153) !important; }
        .group:hover [data-hover-bg="bg-blue-500"] { background-color: rgb(59 130 246) !important; }
        .group:hover [data-hover-bg="bg-lime-500"] { background-color: rgb(132 204 22) !important; }
        .group:hover [data-hover-bg="bg-amber-500"] { background-color: rgb(245 158 11) !important; }
        .group:hover [data-hover-bg="bg-emerald-500"] { background-color: rgb(16 185 129) !important; }
        .group:hover [data-hover-bg="bg-teal-500"] { background-color: rgb(20 184 166) !important; }
        .group:hover [data-hover-bg="bg-red-500"] { background-color: rgb(239 68 68) !important; }
        .group:hover [data-hover-bg="bg-gray-100"] { background-color: rgb(243 244 246) !important; }
        .group:hover [data-hover-bg="bg-violet-500"] { background-color: rgb(139 92 246) !important; }
        .group:hover [data-hover-bg="bg-slate-500"] { background-color: rgb(100 116 139) !important; }
      `}</style>
      {/* Greeting and Search */}
      <HubGreeting />
      <HubSearch />

      {/* Quick Notepad Section - Moved higher for better visibility */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <QuickNotepad />
      </motion.div>

      {/* Apps Grid - folder only on mobile */}
      <AppsGridWithFolder primaryApps={primaryApps} secondaryApps={secondaryApps} />

      {/* Upcoming Events */}
      <UpcomingEvents />
    </div>
  );
}

function AppTile({ app }: { app: AppTile }) {
  return (
    <motion.div
      variants={tileVariants}
      className="relative"
    >
      <Link 
        to={app.href} 
        className="group block"
        title={app.description}
      >
        {/* Compact tile - icon-focused design */}
        <div 
          data-hover-bg={app.hoverBgColor}
          className={`
            relative ${app.bgColor} ${app.textColor}
            border-2 border-black/20
            p-2 md:p-3
            aspect-square
            flex flex-col
            items-center
            justify-center
            gap-1.5
            overflow-hidden
            transition-all duration-300 ease-out
            group-hover:border-black/40
            group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)]
            group-hover:scale-[1.05]
            group-active:scale-[0.95]
          `}
        >
          {/* Icon - larger and centered */}
          <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-7 md:[&>svg]:h-7">
            {app.icon}
          </div>
          
          {/* App name - smaller, centered */}
          <span className="text-[10px] md:text-xs font-black uppercase tracking-wide text-center leading-tight px-1">
            {app.name}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

// Component for apps grid with folder tile
function AppsGridWithFolder({ primaryApps, secondaryApps }: { primaryApps: AppTile[]; secondaryApps: AppTile[] }) {
  const [isFolderOpen, setIsFolderOpen] = useState(false);

  return (
    <div className="space-y-2">
      {/* Main grid with primary apps + folder */}
      <motion.div 
        className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-1.5 md:gap-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {primaryApps.map((app) => <AppTile key={app.id} app={app} />)}
        
        {/* Folder tile - only show if there are secondary apps */}
        {secondaryApps.length > 0 && (
          <FolderTile 
            appCount={secondaryApps.length} 
            isOpen={isFolderOpen}
            onToggle={() => setIsFolderOpen(!isFolderOpen)}
          />
        )}
      </motion.div>

      {/* Expanded apps from folder - appears inline */}
      <AnimatePresence>
        {isFolderOpen && secondaryApps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 8 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div 
              className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-1.5 md:gap-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {secondaryApps.map((app) => <AppTile key={app.id} app={app} />)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Folder tile component - looks like an app tile but opens/closes
function FolderTile({ appCount, isOpen, onToggle }: { appCount: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      variants={tileVariants}
      className="relative"
    >
      <button
        onClick={onToggle}
        className="group block w-full"
        title={`${appCount} more app${appCount !== 1 ? 's' : ''}`}
      >
        <div 
          data-hover-bg="bg-slate-500"
          className={`
            relative bg-slate-400 text-black
            border-2 border-black/20
            p-2 md:p-3
            aspect-square
            flex flex-col
            items-center
            justify-center
            gap-1.5
            overflow-hidden
            transition-all duration-300 ease-out
            group-hover:border-black/40
            group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)]
            group-hover:scale-[1.05]
            active:scale-[0.95]
          `}
        >
          {/* Folder icon - changes to open folder when expanded */}
          <motion.div
            animate={{ rotate: isOpen ? [0, -10, 10, 0] : 0 }}
            transition={{ duration: 0.3 }}
            className="transition-transform duration-300 group-hover:scale-110 [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-7 md:[&>svg]:h-7"
          >
            {isOpen ? (
              <FolderOpen className="w-6 h-6 md:w-7 md:h-7" />
            ) : (
              <Folder className="w-6 h-6 md:w-7 md:h-7" />
            )}
          </motion.div>
          
          {/* Folder label */}
          <span className="text-[10px] md:text-xs font-black uppercase tracking-wide text-center leading-tight px-1">
            More ({appCount})
          </span>
        </div>
      </button>
    </motion.div>
  );
}
