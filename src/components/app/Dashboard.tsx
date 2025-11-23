import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calendar, Users, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export function Dashboard() {
  const [stats, setStats] = useState({
    applications: 0,
    pendingApplications: 0,
    upcomingEvents: 0,
    totalMembers: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Get applications count
      const { count: appsCount } = await supabase
        .from("applications")
        .select("*", { count: "exact", head: true });

      // Get pending applications count
      const { count: pendingCount } = await supabase
        .from("applications")
        .select("*", { count: "exact", head: true })
        .eq("confirmation_status", "pending");

      // Get upcoming events count
      const { count: eventsCount } = await supabase
        .from("events")
        .select("*", { count: "exact", head: true })
        .gte("event_start_time", new Date().toISOString());

      // Get members count
      const { count: membersCount } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true });

      setStats({
        applications: appsCount || 0,
        pendingApplications: pendingCount || 0,
        upcomingEvents: eventsCount || 0,
        totalMembers: membersCount || 0,
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Applications",
      value: stats.applications,
      icon: FileText,
      link: "/app/applications",
      badge: stats.pendingApplications > 0 ? `${stats.pendingApplications} pending` : null,
    },
    {
      title: "Upcoming Events",
      value: stats.upcomingEvents,
      icon: Calendar,
      link: "/app/events",
    },
    {
      title: "Community Members",
      value: stats.totalMembers,
      icon: Users,
      link: "/app/members",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 mb-6">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.title} to={card.link}>
              <Card className="hover:bg-accent transition-colors cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">
                    {card.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-bold">{card.value}</div>
                    {card.badge && (
                      <span className="text-xs text-muted-foreground">
                        {card.badge}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Activity feed coming soon...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
