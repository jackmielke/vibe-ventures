import { useEffect } from "react";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { useUserRole } from "@/hooks/use-user-role";
import { MobileNav } from "@/components/app/MobileNav";
import { OfflineIndicator } from "@/components/app/OfflineIndicator";
import { Dashboard } from "@/components/app/Dashboard";
import { ApplicationsManager } from "@/components/app/ApplicationsManager";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function AppLayout({ children }: { children: React.ReactNode }) {
  const { session, role, isLoading } = useUserRole();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <OfflineIndicator />
        <header className="sticky top-0 z-30 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 h-14">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </header>
        <main className="container max-w-2xl mx-auto px-4 py-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center space-y-4">
            <div className="text-4xl mb-4">🔐</div>
            <h1 className="text-2xl font-bold">Vibe OS</h1>
            <p className="text-muted-foreground">
              Sign in to manage your residency
            </p>
            <Button onClick={() => navigate("/auth")} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <OfflineIndicator />
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card border-b border-border backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold">Vibe OS</h1>
            {role && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                {role}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-2xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <MobileNav />
    </div>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<ApplicationsManager />} />
        <Route path="/events" element={<ComingSoon title="Events" />} />
        <Route path="/members" element={<ComingSoon title="Members" />} />
        <Route path="/settings" element={<ComingSoon title="Settings" />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </AppLayout>
  );
}

function ComingSoon({ title }: { title: string }) {
  return (
    <Card>
      <CardContent className="py-12 text-center">
        <div className="text-4xl mb-4">🚧</div>
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-muted-foreground">Coming soon...</p>
      </CardContent>
    </Card>
  );
}
