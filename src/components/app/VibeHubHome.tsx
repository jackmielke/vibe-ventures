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
    icon: <Users className="w-8 h-8" />,
    href: "/app/members",
    gradient: "from-cyan-400 to-cyan-600",
  },
  {
    id: "applications",
    name: "Applications",
    description: "Review submissions",
    icon: <FileText className="w-8 h-8" />,
    href: "/app/applications",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-8 h-8" />,
    href: "/app/events",
    gradient: "from-orange-400 to-orange-600",
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & videos",
    icon: <Image className="w-8 h-8" />,
    href: "/app/gallery",
    gradient: "from-pink-400 to-pink-600",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Insights & data",
    icon: <BarChart3 className="w-8 h-8" />,
    href: "/app/analytics",
    gradient: "from-green-400 to-green-600",
  },
  {
    id: "finances",
    name: "Finances",
    description: "Stripe & payments",
    icon: <Wallet className="w-8 h-8" />,
    href: "/app/finances",
    gradient: "from-emerald-400 to-emerald-600",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-8 h-8" />,
    href: "/app/blog",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    id: "bot",
    name: "Bot",
    description: "AI assistant config",
    icon: <Bot className="w-8 h-8" />,
    href: "/app/bot",
    gradient: "from-indigo-400 to-indigo-600",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-8 h-8" />,
    href: "/app/portfolio",
    gradient: "from-yellow-400 to-amber-600",
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub configuration",
    icon: <Settings className="w-8 h-8" />,
    href: "/app/settings",
    gradient: "from-gray-400 to-gray-600",
  },
];

export function VibeHubHome() {
  return (
    <div className="p-4 md:p-8 lg:p-12 w-full">
      {/* Welcome header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
        <p className="text-white/50 mt-1">Your command center for the Vibe residency</p>
      </div>

      {/* App Grid */}
      <div className="grid grid-cols-4 gap-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 md:gap-6">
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
      className="flex flex-col items-center text-center group p-3 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200"
    >
      {/* Icon */}
      <div
        className={`
          w-14 h-14 md:w-16 md:h-16 rounded-2xl
          bg-gradient-to-br ${app.gradient}
          flex items-center justify-center
          text-white shadow-lg
          transition-transform duration-200
          group-hover:scale-110 group-active:scale-95
        `}
      >
        {app.icon}
      </div>
      
      {/* Name */}
      <span className="mt-3 text-sm md:text-base font-medium text-white">
        {app.name}
      </span>

      {/* Description - desktop only */}
      <span className="hidden md:block mt-1 text-xs text-white/50">
        {app.description}
      </span>
    </Link>
  );
}
