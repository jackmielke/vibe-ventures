import { useState, useEffect } from "react";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { useUserRole } from "@/hooks/use-user-role";
import { OfflineIndicator } from "@/components/app/OfflineIndicator";
import { VibeHubHome } from "@/components/app/VibeHubHome";
import { ApplicationsManager } from "@/components/app/ApplicationsManager";
import { TeamManager } from "@/components/app/TeamManager";
import { EventsManager } from "@/components/app/EventsManager";
import { BlogManager } from "@/components/app/BlogManager";
import { CommunitiesManager } from "@/components/app/CommunitiesManager";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import vibeHubLogo from "@/assets/vibe-hub-logo.png";

function AppLayout({ children }: { children: React.ReactNode }) {
  const { session, isLoading } = useUserRole();
  const navigate = useNavigate();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  // Fetch user profile for avatar
  useEffect(() => {
    if (session?.user?.id) {
      supabase
        .from("users")
        .select("avatar_url, profile_picture_url")
        .eq("auth_user_id", session.user.id)
        .maybeSingle()
        .then(({ data }) => {
          setAvatarUrl(data?.avatar_url || data?.profile_picture_url || null);
        });
    }
  }, [session?.user?.id]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black">
        <ShootingStars />
        <OfflineIndicator />
        <div className="container max-w-2xl mx-auto px-4 py-8 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-32 w-full rounded-2xl bg-white/5" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <ShootingStars />
        <Card className="w-full max-w-md bg-white/5 border-white/10 backdrop-blur-xl relative z-10">
          <CardContent className="p-8 text-center space-y-6">
            <img 
              src={vibeHubLogo} 
              alt="Vibe Hub" 
              className="w-20 h-20 mx-auto rounded-2xl object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">Vibe Hub</h1>
              <p className="text-white/60">
                Your command center for the residency
              </p>
            </div>
            <Button 
              onClick={() => navigate("/auth")} 
              className="w-full bg-white text-black hover:bg-white/90 font-semibold h-12"
            >
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <ShootingStars />
      <OfflineIndicator />
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center justify-between px-6 lg:px-12 h-14">
          <button 
            onClick={() => navigate("/app")}
            onDoubleClick={() => navigate("/")}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img 
              src={vibeHubLogo} 
              alt="Vibe Hub" 
              className="w-8 h-8 rounded-lg object-cover"
            />
            <h1 className="text-lg font-semibold">Vibe Hub</h1>
          </button>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate("/app/settings")}
              className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/20 hover:border-white/40 transition-colors"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                  <span className="text-xs font-medium text-white">
                    {session?.user?.email?.charAt(0).toUpperCase() || "?"}
                  </span>
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-6 lg:px-12 py-6 relative z-10">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<VibeHubHome />} />
        <Route path="/communities" element={<CommunitiesManager />} />
        <Route path="/applications" element={<ApplicationsManager />} />
        <Route path="/events" element={<EventsManager />} />
        <Route path="/members" element={<TeamManager />} />
        <Route path="/blog" element={<BlogManager />} />
        <Route path="/gallery" element={<ComingSoon title="Gallery" icon="🖼️" />} />
        <Route path="/analytics" element={<ComingSoon title="Analytics" icon="📊" />} />
        <Route path="/portfolio" element={<ComingSoon title="Portfolio" icon="⭐" />} />
        <Route path="/settings" element={<ComingSoon title="Settings" icon="⚙️" />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </AppLayout>
  );
}

function ComingSoon({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
        <span className="text-4xl">{icon}</span>
      </div>
      <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
      <p className="text-white/40">Coming soon...</p>
    </div>
  );
}
