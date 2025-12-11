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
    description: "Manage members and profiles",
    icon: <Users className="w-7 h-7" />,
    href: "/app/members",
    gradient: "from-cyan-400 to-cyan-600",
  },
  {
    id: "applications",
    name: "Applications",
    description: "Review and manage submissions",
    icon: <FileText className="w-7 h-7" />,
    href: "/app/applications",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule and manage events",
    icon: <Calendar className="w-7 h-7" />,
    href: "/app/events",
    gradient: "from-orange-400 to-orange-600",
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Upload and organize photos",
    icon: <Image className="w-7 h-7" />,
    href: "/app/gallery",
    gradient: "from-pink-400 to-pink-600",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Insights and data reports",
    icon: <BarChart3 className="w-7 h-7" />,
    href: "/app/analytics",
    gradient: "from-green-400 to-green-600",
  },
  {
    id: "finances",
    name: "Finances",
    description: "Payments and financial tracking",
    icon: <Wallet className="w-7 h-7" />,
    href: "/app/finances",
    gradient: "from-emerald-400 to-emerald-600",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts and newsletter management",
    icon: <BookOpen className="w-7 h-7" />,
    href: "/app/blog",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    id: "bot",
    name: "Bot",
    description: "AI assistant configuration",
    icon: <Bot className="w-7 h-7" />,
    href: "/app/bot",
    gradient: "from-indigo-400 to-indigo-600",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects showcase",
    icon: <Star className="w-7 h-7" />,
    href: "/app/portfolio",
    gradient: "from-amber-400 to-amber-600",
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub configuration options",
    icon: <Settings className="w-7 h-7" />,
    href: "/app/settings",
    gradient: "from-gray-400 to-gray-600",
  },
];

export function VibeHubHome() {
  return (
    <div className="p-6 lg:p-12 w-full">
      {/* Welcome header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">VIBE HUB</h2>
        <p className="text-white/50 mt-2">Your command center for the Vibe residency</p>
      </div>

      {/* App Grid - 3 columns like reference */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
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
      className="flex flex-col items-center text-center group p-6 lg:p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200"
    >
      {/* Icon Container - larger like reference */}
      <div
        className={`
          w-16 h-16 lg:w-20 lg:h-20 rounded-2xl
          bg-gradient-to-br ${app.gradient}
          flex items-center justify-center
          text-white shadow-lg
          transition-transform duration-200
          group-hover:scale-105
        `}
      >
        {app.icon}
      </div>
      
      {/* Name - uppercase like reference */}
      <span className="mt-5 text-sm lg:text-base font-semibold text-white uppercase tracking-wide">
        {app.name}
      </span>

      {/* Description */}
      <span className="mt-2 text-xs lg:text-sm text-white/40 leading-relaxed">
        {app.description}
      </span>
    </Link>
  );
}
