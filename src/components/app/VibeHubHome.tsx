import { Link } from "react-router-dom";
import { 
  Users, 
  FileText, 
  Calendar, 
  Image, 
  BarChart3, 
  Settings,
  Bot,
  Wallet,
  BookOpen,
  Star
} from "lucide-react";

interface AppTile {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  gradient: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Manage members & roles",
    icon: <Users className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/members",
    gradient: "from-cyan-400 to-cyan-600",
  },
  {
    id: "applications",
    name: "Applications",
    description: "Review submissions",
    icon: <FileText className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/applications",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/events",
    gradient: "from-orange-400 to-orange-600",
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & videos",
    icon: <Image className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/gallery",
    gradient: "from-pink-400 to-pink-600",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Insights & data",
    icon: <BarChart3 className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/analytics",
    gradient: "from-green-400 to-green-600",
  },
  {
    id: "finances",
    name: "Finances",
    description: "Stripe & payments",
    icon: <Wallet className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/finances",
    gradient: "from-emerald-400 to-emerald-600",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/blog",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    id: "bot",
    name: "Bot",
    description: "AI assistant config",
    icon: <Bot className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/bot",
    gradient: "from-indigo-400 to-indigo-600",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/portfolio",
    gradient: "from-yellow-400 to-amber-600",
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub configuration",
    icon: <Settings className="w-7 h-7 md:w-8 md:h-8" />,
    href: "/app/settings",
    gradient: "from-gray-400 to-gray-600",
  },
];

export function VibeHubHome() {
  return (
    <div className="px-2 py-6 md:px-8 md:py-10 max-w-6xl mx-auto">
      {/* Welcome - desktop only */}
      <div className="hidden md:block mb-8">
        <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
        <p className="text-white/50 mt-1">Your command center for the Vibe residency</p>
      </div>

      {/* Mobile: iOS grid | Desktop: Card grid */}
      <div className="grid grid-cols-4 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:gap-5">
        {apps.map((app) => (
          <AppTile key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}

function AppTile({ app }: { app: AppTile }) {
  return (
    <Link
      to={app.href}
      className="flex flex-col items-center gap-1.5 group md:flex-row md:items-center md:gap-4 md:p-4 md:rounded-2xl md:bg-white/5 md:border md:border-white/10 md:hover:bg-white/10 md:hover:border-white/20 transition-all duration-200"
    >
      {/* Icon Container */}
      <div
        className={`
          w-14 h-14 md:w-14 md:h-14 rounded-2xl
          bg-gradient-to-br ${app.gradient}
          flex items-center justify-center flex-shrink-0
          text-white shadow-lg
          transition-transform duration-200
          group-hover:scale-110 md:group-hover:scale-105 group-active:scale-95
        `}
      >
        {app.icon}
      </div>
      
      {/* Label - mobile */}
      <span className="text-xs text-white/70 text-center truncate w-full md:hidden">
        {app.name}
      </span>

      {/* Label + Description - desktop */}
      <div className="hidden md:flex flex-col min-w-0">
        <span className="text-base font-medium text-white truncate">
          {app.name}
        </span>
        <span className="text-sm text-white/50 truncate">
          {app.description}
        </span>
      </div>
    </Link>
  );
}
