import { useEffect, useState } from "react";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { useUserRole } from "@/hooks/use-user-role";
import { OfflineIndicator } from "@/components/app/OfflineIndicator";
import { VibeHubHome } from "@/components/app/VibeHubHome";
import { ApplicationsManager } from "@/components/app/ApplicationsManager";
import { Button } from "@/components/ui/button";
import { LogOut, ChevronLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function AppLayout({ children }: { children: React.ReactNode }) {
  const { session, role, isLoading } = useUserRole();
  const navigate = useNavigate();
  const [currentApp, setCurrentApp] = useState<string | null>(null);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black">
        <OfflineIndicator />
        <div className="container max-w-2xl mx-auto px-4 py-8">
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
        <Card className="w-full max-w-md bg-white/5 border-white/10 backdrop-blur-xl">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">V</span>
            </div>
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
      <OfflineIndicator />
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center justify-between px-4 h-14 max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            {currentApp ? (
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white/60 hover:text-white hover:bg-white/5"
                onClick={() => {
                  setCurrentApp(null);
                  navigate("/app");
                }}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <span className="text-sm font-bold">V</span>
              </div>
            )}
            <h1 className="text-lg font-semibold">
              {currentApp || "Vibe Hub"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {role && (
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 border border-white/10">
                {role}
              </span>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleSignOut}
              className="text-white/60 hover:text-white hover:bg-white/5"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-2xl mx-auto px-4 py-6">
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
        <Route path="/applications" element={<ApplicationsManager />} />
        <Route path="/events" element={<ComingSoon title="Events" icon="📅" />} />
        <Route path="/members" element={<ComingSoon title="Team" icon="👥" />} />
        <Route path="/gallery" element={<ComingSoon title="Gallery" icon="🖼️" />} />
        <Route path="/analytics" element={<ComingSoon title="Analytics" icon="📊" />} />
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
