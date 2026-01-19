import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, BookOpen, Star, Globe, StickyNote, GitBranch, Shield, MapPin, Folder, FolderOpen, GripVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { QuickNotepad } from "./QuickNotepad";
import { HubGreeting } from "./HubGreeting";
import { HubSearch } from "./HubSearch";
import { UpcomingEvents } from "./UpcomingEvents";
import { CommunityHighlights } from "./CommunityHighlights";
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

interface AppTileData {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  bgColor: string;
  textColor: string;
  hoverBgColor: string;
}

const defaultApps: AppTileData[] = [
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
      staggerChildren: 0.03,
      delayChildren: 0.02
    }
  }
};

const tileVariants = {
  hidden: { 
    opacity: 0, 
    y: 15,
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

// Check if we're on desktop
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  
  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);
  
  return isDesktop;
}

// Load/save app order from localStorage
function useAppOrder() {
  const [appOrder, setAppOrder] = useState<string[]>(() => {
    const saved = localStorage.getItem("vibe-hub-app-order");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultApps.map(a => a.id);
      }
    }
    return defaultApps.map(a => a.id);
  });

  const saveOrder = (order: string[]) => {
    setAppOrder(order);
    localStorage.setItem("vibe-hub-app-order", JSON.stringify(order));
  };

  return [appOrder, saveOrder] as const;
}

export function VibeHubHome() {
  const isDesktop = useIsDesktop();
  const [appOrder, setAppOrder] = useAppOrder();
  const [isEditMode, setIsEditMode] = useState(false);

  // Sort apps based on saved order
  const sortedApps = [...defaultApps].sort((a, b) => {
    const aIndex = appOrder.indexOf(a.id);
    const bIndex = appOrder.indexOf(b.id);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  // For mobile: split into primary (7) and secondary (rest)
  const primaryApps = sortedApps.slice(0, 7);
  const secondaryApps = sortedApps.slice(7);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = appOrder.indexOf(active.id as string);
      const newIndex = appOrder.indexOf(over.id as string);
      const newOrder = arrayMove(appOrder, oldIndex, newIndex);
      setAppOrder(newOrder);
    }
  };

  return (
    <div className="w-full">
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
      
      {/* Greeting and Search - Full width */}
      <div className="space-y-4 mb-6">
        <HubGreeting />
        <HubSearch />
      </div>

      {/* Desktop: Two-column dashboard | Mobile: Stacked */}
      <div className="flex flex-col lg:flex-row lg:gap-8">
        
        {/* LEFT COLUMN: Apps */}
        <div className="flex-1 min-w-0 order-2 lg:order-1">
          {/* Edit mode toggle */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-white/40 uppercase tracking-wider">Apps</span>
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`text-xs font-bold uppercase px-2 py-1 transition-all ${
                isEditMode 
                  ? "bg-cyan-400 text-black" 
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              {isEditMode ? "Done" : "Edit"}
            </button>
          </div>

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            {isDesktop ? (
              // Desktop: Show ALL apps in a grid
              <SortableContext items={sortedApps.map(a => a.id)} strategy={rectSortingStrategy}>
                <motion.div 
                  className="grid grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {sortedApps.map((app) => (
                    <SortableAppTile key={app.id} app={app} isEditMode={isEditMode} />
                  ))}
                </motion.div>
              </SortableContext>
            ) : (
              // Mobile: Show folder for secondary apps
              <SortableContext items={sortedApps.map(a => a.id)} strategy={rectSortingStrategy}>
                <MobileAppsGrid 
                  primaryApps={primaryApps} 
                  secondaryApps={secondaryApps}
                  isEditMode={isEditMode}
                />
              </SortableContext>
            )}
          </DndContext>
        </div>

        {/* RIGHT COLUMN: Notes + Events */}
        <div className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 order-1 lg:order-2 mb-6 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            <div className="space-y-4">
              <QuickNotepad />
              <UpcomingEvents />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Community Highlights - Full width at bottom */}
      <div className="mt-8 lg:mt-12">
        <CommunityHighlights />
      </div>
    </div>
  );
}

// Sortable App Tile with drag handle
function SortableAppTile({ app, isEditMode }: { app: AppTileData; isEditMode: boolean }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: app.id, disabled: !isEditMode });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      variants={tileVariants}
      className="relative"
    >
      {isEditMode && (
        <div
          {...attributes}
          {...listeners}
          className="absolute -top-1 -left-1 z-10 p-1 bg-black/80 border border-white/30 cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="w-3 h-3 text-white/70" />
        </div>
      )}
      <Link 
        to={app.href} 
        className={`group block ${isEditMode ? "pointer-events-none" : ""}`}
        title={app.description}
        onClick={(e) => isEditMode && e.preventDefault()}
      >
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
            ${!isEditMode && "group-hover:border-black/40 group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)] group-hover:scale-[1.05]"}
            group-active:scale-[0.95]
            ${isDragging ? "ring-2 ring-cyan-400 shadow-lg" : ""}
            ${isEditMode ? "animate-pulse ring-1 ring-white/20" : ""}
          `}
        >
          <div className={`transition-transform duration-300 ${!isEditMode && "group-hover:scale-110 group-hover:rotate-3"} [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-7 md:[&>svg]:h-7`}>
            {app.icon}
          </div>
          <span className="text-[10px] md:text-xs font-black uppercase tracking-wide text-center leading-tight px-1">
            {app.name}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

// Mobile apps grid with folder
function MobileAppsGrid({ primaryApps, secondaryApps, isEditMode }: { 
  primaryApps: AppTileData[]; 
  secondaryApps: AppTileData[];
  isEditMode: boolean;
}) {
  const [isFolderOpen, setIsFolderOpen] = useState(false);

  return (
    <div className="space-y-2">
      <motion.div 
        className="grid grid-cols-4 gap-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {primaryApps.map((app) => (
          <SortableAppTile key={app.id} app={app} isEditMode={isEditMode} />
        ))}
        
        {secondaryApps.length > 0 && (
          <FolderTile 
            appCount={secondaryApps.length} 
            isOpen={isFolderOpen}
            onToggle={() => setIsFolderOpen(!isFolderOpen)}
          />
        )}
      </motion.div>

      <AnimatePresence>
        {isFolderOpen && secondaryApps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div 
              className="grid grid-cols-4 gap-2 pt-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {secondaryApps.map((app) => (
                <SortableAppTile key={app.id} app={app} isEditMode={isEditMode} />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Folder tile for mobile
function FolderTile({ appCount, isOpen, onToggle }: { appCount: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      variants={tileVariants}
      className="relative"
    >
      <button
        onClick={onToggle}
        className="group block w-full"
        title={`${appCount} more apps`}
      >
        <div 
          data-hover-bg="bg-slate-500"
          className={`
            relative bg-slate-400 text-black
            border-2 border-black/20
            p-2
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
          <motion.div
            animate={{ rotate: isOpen ? [0, -10, 10, 0] : 0 }}
            transition={{ duration: 0.3 }}
            className="transition-transform duration-300 group-hover:scale-110 [&>svg]:w-6 [&>svg]:h-6"
          >
            {isOpen ? <FolderOpen className="w-6 h-6" /> : <Folder className="w-6 h-6" />}
          </motion.div>
          <span className="text-[10px] font-black uppercase tracking-wide text-center leading-tight">
            +{appCount}
          </span>
        </div>
      </button>
    </motion.div>
  );
}
