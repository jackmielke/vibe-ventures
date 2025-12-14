import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, BookOpen, Star, Globe, StickyNote, GitBranch, Shield } from "lucide-react";

interface AppTile {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Members & profiles",
    icon: <Users className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/members",
    color: "bg-cyan-400 text-black"
  },
  {
    id: "applications",
    name: "Apps",
    description: "Review submissions",
    icon: <FileText className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/applications",
    color: "bg-purple-400 text-black"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/events",
    color: "bg-orange-400 text-black"
  },
  {
    id: "notes",
    name: "Notes",
    description: "Ideas & docs",
    icon: <StickyNote className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/notes",
    color: "bg-yellow-400 text-black"
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & media",
    icon: <Image className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/gallery",
    color: "bg-pink-400 text-black"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/blog",
    color: "bg-blue-400 text-black"
  },
  {
    id: "analytics",
    name: "Stats",
    description: "Insights & reports",
    icon: <BarChart3 className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/analytics",
    color: "bg-lime-400 text-black"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/portfolio",
    color: "bg-amber-400 text-black"
  },
  {
    id: "journey",
    name: "Journey",
    description: "Our story timeline",
    icon: <GitBranch className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/journey",
    color: "bg-emerald-400 text-black"
  },
  {
    id: "admin",
    name: "Admin",
    description: "Roles & config",
    icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/admin",
    color: "bg-red-400 text-black"
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub config",
    icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/settings",
    color: "bg-gray-300 text-black"
  },
  {
    id: "communities",
    name: "Hubs",
    description: "All residencies",
    icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/communities",
    color: "bg-violet-400 text-black"
  }
];

export function VibeHubHome() {
  return (
    <div className="w-full">
      {/* Neo-brutalist grid */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-3 md:gap-4">
        {apps.map(app => <AppTile key={app.id} app={app} />)}
      </div>
    </div>
  );
}

function AppTile({ app }: { app: AppTile }) {
  return (
    <Link 
      to={app.href} 
      className="group relative"
    >
      {/* Shadow layer */}
      <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2" />
      
      {/* Main card */}
      <div className={`
        relative ${app.color}
        border-2 md:border-3 border-black
        p-3 md:p-5
        flex flex-col items-center text-center
        transition-transform duration-100
        group-hover:-translate-x-0.5 group-hover:-translate-y-0.5
        group-active:translate-x-1 group-active:translate-y-1
      `}>
        {/* Icon */}
        <div className="mb-2 md:mb-3">
          {app.icon}
        </div>
        
        {/* Name */}
        <span className="text-xs md:text-sm font-black uppercase tracking-tight leading-tight">
          {app.name}
        </span>

        {/* Description - hidden on mobile */}
        <span className="hidden md:block mt-1 text-[10px] font-medium opacity-70 leading-tight">
          {app.description}
        </span>
      </div>
    </Link>
  );
}