import { useState, useEffect } from "react";
import { useNavigate, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useUserRole } from "@/hooks/use-user-role";
import { OfflineIndicator } from "@/components/app/OfflineIndicator";
import { VibeHubHome } from "@/components/app/VibeHubHome";
import { ApplicationsManager } from "@/components/app/ApplicationsManager";
import { TeamManager } from "@/components/app/TeamManager";
import { EventsManager } from "@/components/app/EventsManager";
import { BlogManager } from "@/components/app/BlogManager";
import { CommunitiesManager } from "@/components/app/CommunitiesManager";
import { PortfolioManager } from "@/components/app/PortfolioManager";
import { NotesManager } from "@/components/app/NotesManager";
import GalleryManager from "@/components/app/GalleryManager";
import JourneyTimeline from "@/components/app/JourneyTimeline";
import ResidenciesManager from "@/components/app/ResidenciesManager";
import { SettingsManager } from "@/components/app/SettingsManager";
import { AdminManager } from "@/components/app/AdminManager";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
function AppLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    session,
    isLoading
  } = useUserRole();
  const navigate = useNavigate();
  const location = useLocation();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  // Check if we're on the home page
  const isHomePage = location.pathname === "/app" || location.pathname === "/app/";

  // Fetch user profile for avatar
  useEffect(() => {
    if (session?.user?.id) {
      supabase.from("users").select("avatar_url, profile_picture_url").eq("auth_user_id", session.user.id).maybeSingle().then(({
        data
      }) => {
        setAvatarUrl(data?.avatar_url || data?.profile_picture_url || null);
      });
    }
  }, [session?.user?.id]);
  if (isLoading) {
    return <div className="min-h-screen bg-black">
        <ShootingStars />
        <OfflineIndicator />
        <div className="container max-w-2xl mx-auto px-4 py-8 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-32 w-full rounded-2xl bg-white/5" />)}
          </div>
        </div>
      </div>;
  }
  if (!session) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative">
        <ShootingStars />
        
        <div className="w-full max-w-md relative z-10">
          {/* Logo with glow */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 blur-2xl bg-white/20 rounded-full scale-150" />
              <img 
                src="/vibe-app-icon.png" 
                alt="Vibe Hub" 
                className="relative w-24 h-24 object-contain"
              />
            </div>
          </div>

          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Vibe Hub</h1>
            <p className="text-zinc-400">Your command center for the residency</p>
          </div>

          {/* Sign In Button */}
          <Button 
            onClick={() => navigate("/auth", { state: { from: "/app" } })} 
            className="w-full bg-white text-black hover:bg-zinc-200 font-medium h-12"
          >
            Sign In
          </Button>

          {/* Sign up link */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/auth", { state: { from: "/app" } })}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Don't have an account? Sign up
            </button>
          </div>
        </div>
      </div>
    );
  }
  return <div className="min-h-screen bg-black text-white">
      {/* Shooting stars on all pages */}
      <ShootingStars />
      
      <OfflineIndicator />
      
      {/* Header - adapts to page */}
      <header className="sticky top-0 z-30 bg-black border-b-4 border-black">
        <div className="flex items-center justify-between px-4 md:px-8 h-14">
          <button onClick={() => navigate("/app")} onDoubleClick={() => navigate("/")} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            
            <h1 className="text-white text-lg font-black uppercase tracking-tight">Vibe Hub</h1>
          </button>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/app/settings")} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden hover:border-cyan-400 transition-colors">
              {avatarUrl ? <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-lime-400 flex items-center justify-center">
                  <span className="text-xs font-black text-black">
                    {session?.user?.email?.charAt(0).toUpperCase() || "?"}
                  </span>
                </div>}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 md:px-8 py-6 relative z-10">
        {children}
      </main>
    </div>;
}
export default function App() {
  return <AppLayout>
      <Routes>
        <Route path="/" element={<VibeHubHome />} />
        <Route path="/communities" element={<CommunitiesManager />} />
        <Route path="/applications" element={<ApplicationsManager />} />
        <Route path="/events" element={<EventsManager />} />
        <Route path="/members" element={<TeamManager />} />
        <Route path="/notes" element={<NotesManager />} />
        <Route path="/blog" element={<BlogManager />} />
        <Route path="/gallery" element={<GalleryManager />} />
        <Route path="/analytics" element={<ComingSoon title="Analytics" icon="📊" />} />
        <Route path="/portfolio" element={<PortfolioManager />} />
        <Route path="/journey" element={<JourneyTimeline />} />
        <Route path="/residencies" element={<ResidenciesManager />} />
        <Route path="/settings" element={<SettingsManager />} />
        <Route path="/admin" element={<AdminManager />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </AppLayout>;
}
function ComingSoon({
  title,
  icon
}: {
  title: string;
  icon: string;
}) {
  return <div className="flex flex-col items-center justify-center py-20">
      <div className="w-20 h-20 border-4 border-white/20 bg-white/5 flex items-center justify-center mb-6 backdrop-blur-sm">
        <span className="text-4xl">{icon}</span>
      </div>
      <h2 className="text-xl font-black text-white uppercase mb-2">{title}</h2>
      <p className="text-white/50">Coming soon...</p>
    </div>;
}