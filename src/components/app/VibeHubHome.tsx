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
  color: string;
  size: "small" | "medium" | "large";
  stats?: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Manage members & roles",
    icon: <Users className="w-6 h-6" />,
    href: "/app/members",
    color: "from-cyan-500/20 to-cyan-500/5",
    size: "large",
    stats: "32 members"
  },
  {
    id: "applications",
    name: "Applications",
    description: "Review submissions",
    icon: <FileText className="w-6 h-6" />,
    href: "/app/applications",
    color: "from-purple-500/20 to-purple-500/5",
    size: "medium",
    stats: "12 pending"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-6 h-6" />,
    href: "/app/events",
    color: "from-orange-500/20 to-orange-500/5",
    size: "medium",
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & videos",
    icon: <Image className="w-6 h-6" />,
    href: "/app/gallery",
    color: "from-pink-500/20 to-pink-500/5",
    size: "small",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Insights & data",
    icon: <BarChart3 className="w-6 h-6" />,
    href: "/app/analytics",
    color: "from-green-500/20 to-green-500/5",
    size: "small",
  },
  {
    id: "finances",
    name: "Finances",
    description: "Stripe & payments",
    icon: <Wallet className="w-6 h-6" />,
    href: "/app/finances",
    color: "from-emerald-500/20 to-emerald-500/5",
    size: "small",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-6 h-6" />,
    href: "/app/blog",
    color: "from-blue-500/20 to-blue-500/5",
    size: "small",
  },
  {
    id: "bot",
    name: "Telegram Bot",
    description: "AI assistant config",
    icon: <Bot className="w-6 h-6" />,
    href: "/app/bot",
    color: "from-indigo-500/20 to-indigo-500/5",
    size: "medium",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-6 h-6" />,
    href: "/app/portfolio",
    color: "from-yellow-500/20 to-yellow-500/5",
    size: "small",
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub configuration",
    icon: <Settings className="w-6 h-6" />,
    href: "/app/settings",
    color: "from-gray-500/20 to-gray-500/5",
    size: "small",
  },
];

export function VibeHubHome() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
        <p className="text-white/50">Your command center for the Vibe residency</p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-3">
        {apps.map((app) => (
          <AppTileComponent key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}

function AppTileComponent({ app }: { app: AppTile }) {
  const sizeClasses = {
    small: "col-span-1 aspect-square",
    medium: "col-span-1 aspect-[4/3]",
    large: "col-span-2 aspect-[2/1]",
  };

  return (
    <Link
      to={app.href}
      className={`
        ${sizeClasses[app.size]}
        relative group rounded-2xl overflow-hidden
        bg-gradient-to-br ${app.color}
        border border-white/5 hover:border-white/20
        transition-all duration-300 ease-out
        hover:scale-[1.02] hover:shadow-lg hover:shadow-white/5
        p-4 flex flex-col justify-between
      `}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-white/5 to-transparent" />
      
      {/* Icon */}
      <div className="relative z-10 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/80 group-hover:text-white transition-colors">
        {app.icon}
      </div>

      {/* Content */}
      <div className="relative z-10 mt-auto">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="font-semibold text-white text-lg leading-tight">{app.name}</h3>
            <p className="text-white/40 text-sm mt-0.5">{app.description}</p>
          </div>
          {app.stats && (
            <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">
              {app.stats}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
