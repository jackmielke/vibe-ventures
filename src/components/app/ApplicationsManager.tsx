import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Check, X, Mail, Calendar, Home, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface Application {
  id: string;
  full_name: string;
  email: string;
  residency_tier: string;
  confirmation_status: string;
  excited_to_build: string;
  contribution: string;
  seeking_experiences: string[];
  want_house_accommodation: boolean;
  planning_dev_connect: boolean;
  created_at: string;
}

export function ApplicationsManager() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      console.error("Error loading applications:", error);
      toast({
        title: "Error",
        description: "Failed to load applications",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("applications")
        .update({ confirmation_status: status })
        .eq("id", id);

      if (error) throw error;

      setApplications((prev) =>
        prev.map((app) =>
          app.id === id ? { ...app, confirmation_status: status } : app
        )
      );

      toast({
        title: "Success",
        description: `Application ${status}`,
      });
    } catch (error) {
      console.error("Error updating application:", error);
      toast({
        title: "Error",
        description: "Failed to update application",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500/10 text-green-500";
      case "rejected":
        return "bg-red-500/10 text-red-500";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32 mt-2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {applications.map((app) => (
        <Card key={app.id} className="overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <CardTitle className="text-lg">{app.full_name}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Mail className="h-3 w-3" />
                  <span className="truncate">{app.email}</span>
                </div>
              </div>
              <Badge className={getStatusColor(app.confirmation_status)}>
                {app.confirmation_status}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Tier</div>
              <Badge variant="outline">{app.residency_tier}</Badge>
            </div>

            {(app.want_house_accommodation || app.planning_dev_connect) && (
              <div className="flex gap-2 flex-wrap">
                {app.want_house_accommodation && (
                  <Badge variant="secondary" className="gap-1">
                    <Home className="h-3 w-3" />
                    House
                  </Badge>
                )}
                {app.planning_dev_connect && (
                  <Badge variant="secondary" className="gap-1">
                    <Calendar className="h-3 w-3" />
                    DevConnect
                  </Badge>
                )}
              </div>
            )}

            <div>
              <div className="text-xs text-muted-foreground mb-1">
                Excited to build
              </div>
              <p className="text-sm line-clamp-2">{app.excited_to_build}</p>
            </div>

            <div>
              <div className="text-xs text-muted-foreground mb-1">
                Contribution
              </div>
              <p className="text-sm line-clamp-2">{app.contribution}</p>
            </div>

            {app.seeking_experiences.length > 0 && (
              <div>
                <div className="text-xs text-muted-foreground mb-1">
                  Seeking experiences
                </div>
                <div className="flex flex-wrap gap-1">
                  {app.seeking_experiences.slice(0, 3).map((exp, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {exp}
                    </Badge>
                  ))}
                  {app.seeking_experiences.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{app.seeking_experiences.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {app.confirmation_status === "pending" && (
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => updateStatus(app.id, "approved")}
                >
                  <Check className="h-4 w-4 mr-1" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => updateStatus(app.id, "rejected")}
                >
                  <X className="h-4 w-4 mr-1" />
                  Reject
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {applications.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No applications yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
