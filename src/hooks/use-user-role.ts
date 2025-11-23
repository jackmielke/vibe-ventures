import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

type UserRole = "admin" | "moderator" | "member" | null;

export function useUserRole() {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        checkRole(session);
      } else {
        setIsLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          setTimeout(() => {
            checkRole(session);
          }, 0);
        } else {
          setRole(null);
          setIsLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const checkRole = async (userSession: Session) => {
    try {
      // Get internal user ID
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', userSession.user.id)
        .single();

      if (!userData) {
        setRole(null);
        setIsLoading(false);
        return;
      }

      // Check user role
      const { data: userRole } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userData.id)
        .single();

      setRole(userRole?.role || "member");
    } catch (error) {
      console.error('Error checking role:', error);
      setRole("member");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    session,
    role,
    isLoading,
    isAdmin: role === "admin",
    isModerator: role === "moderator" || role === "admin",
  };
}
