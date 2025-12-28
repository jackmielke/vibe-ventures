import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

interface Event {
  id: string;
  title: string;
  event_start_time: string;
  event_location: string | null;
}

const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";

export function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      const now = new Date().toISOString();
      const { data } = await supabase
        .from("events")
        .select("id, title, event_start_time, event_location")
        .eq("community_id", COMMUNITY_ID)
        .gte("event_start_time", now)
        .order("event_start_time", { ascending: true })
        .limit(3);

      setEvents(data || []);
      setIsLoading(false);
    };

    fetchEvents();
  }, []);

  if (isLoading) {
    return (
      <div className="border-4 border-white bg-black p-4 md:p-6">
        <div className="animate-pulse space-y-3">
          <div className="h-6 bg-white/10 w-1/3" />
          <div className="h-16 bg-white/5" />
          <div className="h-16 bg-white/5" />
        </div>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="border-4 border-white/20 bg-black p-4 md:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-orange-400" />
          <h3 className="font-black text-white uppercase tracking-wide">Upcoming Events</h3>
        </div>
        <p className="text-white/50 text-sm">No upcoming events scheduled</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="border-4 border-white bg-black"
    >
      <div className="flex items-center justify-between p-4 md:p-5 border-b-2 border-white/20">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-400" />
          <h3 className="font-black text-white uppercase tracking-wide">Upcoming Events</h3>
        </div>
        <button
          onClick={() => navigate("/app/events")}
          className="text-white/60 hover:text-white text-xs font-bold uppercase flex items-center gap-1 transition-colors"
        >
          View all <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="divide-y divide-white/10">
        {events.map((event) => (
          <button
            key={event.id}
            onClick={() => navigate("/app/events")}
            className="w-full p-4 md:p-5 hover:bg-white/5 transition-colors text-left"
          >
            <p className="font-bold text-white mb-1 truncate">{event.title}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/50">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {format(new Date(event.event_start_time), "EEE, MMM d · h:mm a")}
              </span>
              {event.event_location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {event.event_location}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
