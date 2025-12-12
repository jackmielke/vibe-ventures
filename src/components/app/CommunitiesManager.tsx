import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, Star, StarOff, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Hardcoded Vibe Ventures communities
const VIBE_COMMUNITIES = [
  {
    id: "4202857f-13fd-4407-8906-3f8ffe63e510",
    name: "Vibe Code Residency",
    description: "Building at the speed of intuition for one month in Argentina as part of Edge City Patagonia",
    location: "Patagonia, Argentina",
    memberCount: 16,
    status: "completed",
    gradient: "from-cyan-500 to-purple-600",
    coverImage: "/lovable-uploads/59934c7a-2e16-4fcc-bda0-c3a1348521c2.png",
  },
  {
    id: "f6850f7e-3744-4e3c-bac3-7fe63242ad42",
    name: "Edge City Patagonia",
    description: "A month-long popup village for builders, researchers, and creators in the Andes",
    location: "Patagonia, Argentina",
    memberCount: 569,
    status: "completed",
    gradient: "from-emerald-500 to-teal-600",
    coverImage: "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
  },
  {
    id: "thailand-2026",
    name: "Thailand Residency 2026",
    description: "Two months of building, living, and accelerating your creative life in paradise",
    location: "Koh Phangan, Thailand",
    memberCount: 0,
    status: "upcoming",
    gradient: "from-amber-500 to-orange-600",
    coverImage: "/lovable-uploads/thailand-1.png",
  },
  {
    id: "bb93af8f-3d13-458e-a580-207d374bbe39",
    name: "Edge Esmeralda",
    description: "The original Edge City experience",
    location: "Healdsburg, CA",
    memberCount: 0,
    status: "completed",
    gradient: "from-violet-500 to-purple-600",
    coverImage: null,
  },
];

export function CommunitiesManager() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "completed":
        return "bg-white/10 text-white/60 border-white/20";
      default:
        return "bg-white/10 text-white/50 border-white/20";
    }
  };

  // Sort: favorites first, then by status (upcoming > active > completed)
  const sortedCommunities = [...VIBE_COMMUNITIES].sort((a, b) => {
    const aFav = favorites.has(a.id) ? 1 : 0;
    const bFav = favorites.has(b.id) ? 1 : 0;
    if (aFav !== bFav) return bFav - aFav;
    
    const statusOrder = { upcoming: 0, active: 1, completed: 2 };
    return (statusOrder[a.status as keyof typeof statusOrder] || 2) - 
           (statusOrder[b.status as keyof typeof statusOrder] || 2);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-white">Communities</h2>
        <p className="text-sm text-white/50">
          All Vibe Ventures residencies and events
        </p>
      </div>

      {/* Communities Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {sortedCommunities.map((community) => (
          <Card
            key={community.id}
            className="bg-white/5 border-white/10 hover:bg-white/[0.07] transition-all overflow-hidden group"
          >
            {/* Cover Image */}
            {community.coverImage && (
              <div className="h-32 overflow-hidden relative">
                <img
                  src={community.coverImage}
                  alt={community.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
            )}

            <CardContent className={`p-4 ${community.coverImage ? "-mt-8 relative z-10" : ""}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white truncate">
                      {community.name}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`text-xs ${getStatusColor(community.status)}`}
                    >
                      {community.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-white/50 line-clamp-2 mb-3">
                    {community.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {community.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {community.memberCount} members
                    </span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 h-8 w-8 text-white/40 hover:text-amber-400 hover:bg-white/5"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(community.id);
                  }}
                >
                  {favorites.has(community.id) ? (
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ) : (
                    <StarOff className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                <Link
                  to={`/app/members?community=${community.id}`}
                  className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  View Members
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
