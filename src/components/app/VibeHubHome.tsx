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
  icon: React.ReactNode;
  href: string;
  gradient: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    icon: <Users className="w-7 h-7" />,
    href: "/app/members",
    gradient: "from-cyan-400 to-cyan-600",
  },
  {
    id: "applications",
    name: "Applications",
    icon: <FileText className="w-7 h-7" />,
    href: "/app/applications",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    id: "events",
    name: "Events",
    icon: <Calendar className="w-7 h-7" />,
    href: "/app/events",
    gradient: "from-orange-400 to-orange-600",
  },
  {
    id: "gallery",
    name: "Gallery",
    icon: <Image className="w-7 h-7" />,
    href: "/app/gallery",
    gradient: "from-pink-400 to-pink-600",
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: <BarChart3 className="w-7 h-7" />,
    href: "/app/analytics",
    gradient: "from-green-400 to-green-600",
  },
  {
    id: "finances",
    name: "Finances",
    icon: <Wallet className="w-7 h-7" />,
    href: "/app/finances",
    gradient: "from-emerald-400 to-emerald-600",
  },
  {
    id: "blog",
    name: "Blog",
    icon: <BookOpen className="w-7 h-7" />,
    href: "/app/blog",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    id: "bot",
    name: "Bot",
    icon: <Bot className="w-7 h-7" />,
    href: "/app/bot",
    gradient: "from-indigo-400 to-indigo-600",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    icon: <Star className="w-7 h-7" />,
    href: "/app/portfolio",
    gradient: "from-yellow-400 to-amber-600",
  },
  {
    id: "settings",
    name: "Settings",
    icon: <Settings className="w-7 h-7" />,
    href: "/app/settings",
    gradient: "from-gray-400 to-gray-600",
  },
];

export function VibeHubHome() {
  return (
    <div className="px-2 py-6">
      {/* App Grid - iOS style */}
      <div className="grid grid-cols-4 gap-4">
        {apps.map((app) => (
          <AppIcon key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}

function AppIcon({ app }: { app: AppTile }) {
  return (
    <Link
      to={app.href}
      className="flex flex-col items-center gap-1.5 group"
    >
      {/* Icon Container */}
      <div
        className={`
          w-14 h-14 rounded-2xl
          bg-gradient-to-br ${app.gradient}
          flex items-center justify-center
          text-white shadow-lg
          transition-transform duration-200
          group-hover:scale-110 group-active:scale-95
        `}
      >
        {app.icon}
      </div>
      
      {/* Label */}
      <span className="text-xs text-white/70 text-center truncate w-full">
        {app.name}
      </span>
    </Link>
  );
}
