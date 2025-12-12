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
      color: "bg-cyan-400",
    },
    {
      title: "Upcoming Events",
      value: stats.upcomingEvents,
      icon: Calendar,
      link: "/app/events",
      color: "bg-lime-400",
    },
    {
      title: "Community Members",
      value: stats.totalMembers,
      icon: Users,
      link: "/app/members",
      color: "bg-amber-400",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 mb-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-4 border-black">
            <CardHeader>
              <Skeleton className="h-4 w-24 bg-black/10" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 bg-black/10" />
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
              <Card className={`${card.color} border-4 border-black hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all cursor-pointer`}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-black uppercase text-black">
                    {card.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-black" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-black text-black">{card.value}</div>
                    {card.badge && (
                      <span className="text-xs text-black/60 font-bold">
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

      <Card className="bg-white border-4 border-black">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-black uppercase text-black">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-black/50">
            Activity feed coming soon...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}