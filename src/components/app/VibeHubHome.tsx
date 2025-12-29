import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, BookOpen, Star, Globe, StickyNote, GitBranch, Shield, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { QuickNotepad } from "./QuickNotepad";
import { HubGreeting } from "./HubGreeting";
import { HubSearch } from "./HubSearch";
import { UpcomingEvents } from "./UpcomingEvents";

interface AppTile {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  bgColor: string;
  textColor: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Members & profiles",
    icon: <Users className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/members",
    bgColor: "bg-cyan-400",
    textColor: "text-black"
  },
  {
    id: "applications",
    name: "Apps",
    description: "Review submissions",
    icon: <FileText className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/applications",
    bgColor: "bg-purple-400",
    textColor: "text-black"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/events",
    bgColor: "bg-orange-400",
    textColor: "text-black"
  },
  {
    id: "notes",
    name: "Notes",
    description: "Ideas & docs",
    icon: <StickyNote className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/notes",
    bgColor: "bg-yellow-400",
    textColor: "text-black"
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & media",
    icon: <Image className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/gallery",
    bgColor: "bg-pink-400",
    textColor: "text-black"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/blog",
    bgColor: "bg-blue-400",
    textColor: "text-black"
  },
  {
    id: "analytics",
    name: "Stats",
    description: "Insights & reports",
    icon: <BarChart3 className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/analytics",
    bgColor: "bg-lime-400",
    textColor: "text-black"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/portfolio",
    bgColor: "bg-amber-400",
    textColor: "text-black"
  },
  {
    id: "journey",
    name: "Journey",
    description: "Our story timeline",
    icon: <GitBranch className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/journey",
    bgColor: "bg-emerald-400",
    textColor: "text-black"
  },
  {
    id: "residencies",
    name: "Residencies",
    description: "Manage locations",
    icon: <MapPin className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/residencies",
    bgColor: "bg-teal-400",
    textColor: "text-black"
  },
  {
    id: "admin",
    name: "Admin",
    description: "Roles & config",
    icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/admin",
    bgColor: "bg-red-400",
    textColor: "text-black"
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub config",
    icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/settings",
    bgColor: "bg-white",
    textColor: "text-black"
  },
  {
    id: "communities",
    name: "Hubs",
    description: "All residencies",
    icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/communities",
    bgColor: "bg-violet-400",
    textColor: "text-black"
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
  return (
    <div className="w-full space-y-6">
      {/* Greeting and Search */}
      <HubGreeting />
      <HubSearch />

      {/* Neo-brutalist grid container */}
      <motion.div 
        className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {apps.map((app) => <AppTile key={app.id} app={app} />)}
      </motion.div>

      {/* Quick Notepad Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <QuickNotepad />
      </motion.div>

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
      >
        {/* Main block - brutalist style matching landing page */}
        <div 
          className={`
            relative ${app.bgColor} ${app.textColor}
            border-2 md:border-4 border-black/20
            p-2 md:p-6
            min-h-[100px] md:min-h-[180px]
            flex flex-col
            overflow-hidden
            transition-all duration-200 ease-out
            group-hover:bg-black group-hover:text-white
            group-active:scale-[0.98]
            justify-center items-center md:justify-between md:items-stretch
          `}
        >
          {/* Mobile: centered stacked layout, Desktop: side by side at top */}
          <div className="flex flex-col items-center gap-1 md:gap-2 md:flex-row md:items-start md:justify-between md:w-full">
            <div className="transition-transform duration-200 group-hover:scale-110 [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-10 md:[&>svg]:h-10 md:order-2">
              {app.icon}
            </div>
            <span className="inline-block px-2 py-1 md:px-4 md:py-2 bg-black/20 group-hover:bg-white/20 text-[10px] md:text-base font-black uppercase tracking-wide transition-colors duration-200 w-fit md:order-1">
              {app.name}
            </span>
          </div>
          
          {/* Description at bottom - hidden on mobile */}
          <p className="hidden md:block text-sm font-bold uppercase tracking-wide opacity-70 group-hover:opacity-100 transition-opacity duration-200 mt-4">
            {app.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
