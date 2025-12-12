import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, Bot, Wallet, BookOpen, Star, Globe } from "lucide-react";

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
    icon: <Users className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/members",
    gradient: "from-cyan-400 to-cyan-600"
  },
  {
    id: "applications",
    name: "Applications",
    description: "Review and manage submissions",
    icon: <FileText className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/applications",
    gradient: "from-purple-400 to-purple-600"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule and manage events",
    icon: <Calendar className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/events",
    gradient: "from-orange-400 to-orange-600"
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Upload and organize photos",
    icon: <Image className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/gallery",
    gradient: "from-pink-400 to-pink-600"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts and newsletter",
    icon: <BookOpen className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/blog",
    gradient: "from-blue-400 to-blue-600"
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Insights and reports",
    icon: <BarChart3 className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/analytics",
    gradient: "from-green-400 to-green-600"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/portfolio",
    gradient: "from-amber-400 to-amber-600"
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub configuration",
    icon: <Settings className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/settings",
    gradient: "from-gray-400 to-gray-600"
  },
  {
    id: "communities",
    name: "Communities",
    description: "Browse all residencies",
    icon: <Globe className="w-5 h-5 md:w-7 md:h-7" />,
    href: "/app/communities",
    gradient: "from-violet-400 to-purple-600"
  }
];
export function VibeHubHome() {
  return <div className="w-full">
      {/* App Grid - 4 columns on mobile, 3 on desktop */}
      <div className="grid grid-cols-4 md:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
        {apps.map(app => <AppTile key={app.id} app={app} />)}
      </div>
    </div>;
}
function AppTile({
  app
}: {
  app: AppTile;
}) {
  return <Link to={app.href} className="flex flex-col items-center text-center group p-3 md:p-6 lg:p-8 md:rounded-2xl md:bg-white/[0.03] md:border md:border-white/10 md:hover:bg-white/[0.06] md:hover:border-white/20 transition-all duration-200">
      {/* Icon Container - bigger on mobile, no container border */}
      <div className={`
          w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-2xl
          bg-gradient-to-br ${app.gradient}
          flex items-center justify-center
          text-white shadow-lg
          transition-transform duration-200
          group-hover:scale-105
        `}>
        {app.icon}
      </div>
      
      {/* Name */}
      <span className="mt-2 md:mt-5 text-[11px] md:text-sm lg:text-base font-medium md:font-semibold text-white/80 md:text-white uppercase tracking-wide">
        {app.name}
      </span>

      {/* Description - hidden on mobile */}
      <span className="hidden md:block mt-2 text-xs lg:text-sm text-white/40 leading-relaxed">
        {app.description}
      </span>
    </Link>;
}