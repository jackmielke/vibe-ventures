import { useState, useEffect } from "react";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";

export function HubGreeting() {
  const [firstName, setFirstName] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Get user's first name
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        supabase
          .from("users")
          .select("name, username")
          .eq("auth_user_id", user.id)
          .maybeSingle()
          .then(({ data }) => {
            setFirstName(data?.name?.split(" ")[0] || data?.username || null);
          });
      }
    });

    // Update time every minute
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
        {getGreeting()}{firstName ? `, ${firstName}` : ""}
      </h2>
      <p className="text-white/60 text-sm font-medium mt-1">
        {format(currentTime, "EEEE, MMMM d, yyyy")}
      </p>
    </div>
  );
}
