import { Link } from "react-router-dom";
import { Users, FileText, Calendar, Image, BarChart3, Settings, BookOpen, Star, Globe, StickyNote, GitBranch, Shield, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface AppTile {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  glow: string;
}

const apps: AppTile[] = [
  {
    id: "team",
    name: "Team",
    description: "Members & profiles",
    icon: <Users className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/members",
    color: "bg-cyan-400",
    glow: "shadow-cyan-400/50"
  },
  {
    id: "applications",
    name: "Apps",
    description: "Review submissions",
    icon: <FileText className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/applications",
    color: "bg-purple-400",
    glow: "shadow-purple-400/50"
  },
  {
    id: "events",
    name: "Events",
    description: "Schedule & manage",
    icon: <Calendar className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/events",
    color: "bg-orange-400",
    glow: "shadow-orange-400/50"
  },
  {
    id: "notes",
    name: "Notes",
    description: "Ideas & docs",
    icon: <StickyNote className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/notes",
    color: "bg-yellow-400",
    glow: "shadow-yellow-400/50"
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Photos & media",
    icon: <Image className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/gallery",
    color: "bg-pink-400",
    glow: "shadow-pink-400/50"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Posts & newsletter",
    icon: <BookOpen className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/blog",
    color: "bg-blue-400",
    glow: "shadow-blue-400/50"
  },
  {
    id: "analytics",
    name: "Stats",
    description: "Insights & reports",
    icon: <BarChart3 className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/analytics",
    color: "bg-lime-400",
    glow: "shadow-lime-400/50"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Community projects",
    icon: <Star className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/portfolio",
    color: "bg-amber-400",
    glow: "shadow-amber-400/50"
  },
  {
    id: "journey",
    name: "Journey",
    description: "Our story timeline",
    icon: <GitBranch className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/journey",
    color: "bg-emerald-400",
    glow: "shadow-emerald-400/50"
  },
  {
    id: "residencies",
    name: "Residencies",
    description: "Manage locations",
    icon: <MapPin className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/residencies",
    color: "bg-teal-400",
    glow: "shadow-teal-400/50"
  },
  {
    id: "admin",
    name: "Admin",
    description: "Roles & config",
    icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/admin",
    color: "bg-red-400",
    glow: "shadow-red-400/50"
  },
  {
    id: "settings",
    name: "Settings",
    description: "Hub config",
    icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/settings",
    color: "bg-gray-300",
    glow: "shadow-gray-300/50"
  },
  {
    id: "communities",
    name: "Hubs",
    description: "All residencies",
    icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
    href: "/app/communities",
    color: "bg-violet-400",
    glow: "shadow-violet-400/50"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

const tileVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.9
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 400,
      damping: 25
    }
  }
};

export function VibeHubHome() {
  return (
    <div className="w-full">
      <motion.div 
        className="grid grid-cols-3 md:grid-cols-3 gap-3 md:gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {apps.map((app, index) => <AppTile key={app.id} app={app} index={index} />)}
      </motion.div>
    </div>
  );
}

function AppTile({ app, index }: { app: AppTile; index: number }) {
  // Create subtle floating animation with offset based on index
  const floatDelay = index * 0.2;
  
  return (
    <motion.div
      variants={tileVariants}
      whileHover={{ 
        scale: 1.05,
        y: -4,
        transition: { type: "spring", stiffness: 400, damping: 20 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Link 
        to={app.href} 
        className="group relative block"
      >
        {/* Glow effect on hover */}
        <motion.div 
          className={`absolute inset-0 ${app.glow} blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
          style={{ 
            boxShadow: `0 0 40px currentColor`,
          }}
        />
        
        {/* Shadow layer with animation */}
        <motion.div 
          className="absolute inset-0 bg-black/80 translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2 rounded-lg"
          animate={{
            translateX: [4, 6, 4],
            translateY: [4, 6, 4],
          }}
          transition={{
            duration: 3,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Main card */}
        <motion.div 
          className={`
            relative ${app.color} text-black
            border-2 md:border-3 border-black
            rounded-lg
            p-3 md:p-5
            flex flex-col items-center text-center
            overflow-hidden
          `}
          animate={{
            y: [0, -2, 0],
          }}
          transition={{
            duration: 2.5,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </div>
          
          {/* Icon with bounce */}
          <motion.div 
            className="mb-2 md:mb-3 relative z-10"
            whileHover={{
              rotate: [0, -10, 10, 0],
              transition: { duration: 0.4 }
            }}
          >
            {app.icon}
          </motion.div>
          
          {/* Name */}
          <span className="text-xs md:text-sm font-black uppercase tracking-tight leading-tight relative z-10">
            {app.name}
          </span>

          {/* Description - hidden on mobile */}
          <span className="hidden md:block mt-1 text-[10px] font-medium opacity-70 leading-tight relative z-10">
            {app.description}
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
}
