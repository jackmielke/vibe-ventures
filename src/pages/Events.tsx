import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Users, ExternalLink, LogIn } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { format, isAfter, parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import type { User, Session } from '@supabase/supabase-js';

interface Event {
  id: string;
  title: string;
  description: string;
  event_start_time: string;
  event_end_time: string;
  event_location: string;
  event_type: string;
  current_attendees: number;
  max_attendees: number | null;
  registration_required: boolean;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        // Fetch events when user logs in
        if (session?.user) {
          setTimeout(() => {
            fetchEvents();
          }, 0);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchEvents();
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchEvents = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('event_status', 'published')
        .eq('is_public', true)
        .order('event_start_time', { ascending: true });

      if (error) throw error;

      // Filter to only show upcoming events
      const upcomingEvents = data?.filter(event => 
        isAfter(parseISO(event.event_start_time), new Date())
      ) || [];

      setEvents(upcomingEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = () => {
    navigate('/auth');
  };

  const formatEventTime = (startTime: string, endTime: string) => {
    const start = parseISO(startTime);
    const end = parseISO(endTime);
    
    return {
      date: format(start, 'EEEE, MMMM d, yyyy'),
      time: `${format(start, 'h:mm a')} - ${format(end, 'h:mm a')} PT`
    };
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'virtual':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      case 'in-person':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show authentication prompt if not signed in
  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Upcoming Events
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Join the Vibe Code community for coding sessions, workshops, and innovative gatherings that bring creators together.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="border-0 bg-card/60 backdrop-blur-sm">
              <CardHeader className="text-center pb-3">
                <LogIn className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl">Sign In Required</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">
                  Please sign in to view upcoming events and join the community.
                </p>
                <Button onClick={handleSignIn} className="w-full">
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Upcoming Events
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join the Vibe Code community for coding sessions, workshops, and innovative gatherings that bring creators together.
          </p>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No upcoming events</h3>
            <p className="text-muted-foreground">Check back soon for exciting new events!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => {
              const { date, time } = formatEventTime(event.event_start_time, event.event_end_time);
              
              return (
                <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                        {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                      </Badge>
                      {event.registration_required && (
                        <Badge variant="outline" className="text-xs">
                          RSVP Required
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm line-clamp-3">
                      {event.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{date}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{time}</span>
                      </div>
                      
                      {event.event_location && (
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="truncate">
                            {/* Show full location for authenticated users, hide sensitive details otherwise */}
                            {event.event_location.includes('zoom.us') || event.event_location.includes('meet.google') || event.event_location.includes('teams.microsoft') 
                              ? 'Online (Link shared with attendees)' 
                              : event.event_location
                            }
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-primary" />
                        <span>
                          {event.current_attendees} 
                          {event.max_attendees ? ` / ${event.max_attendees}` : ''} attending
                        </span>
                      </div>
                    </div>
                    
                    <Button className="w-full mt-4 group-hover:bg-primary/90 transition-colors">
                      Join Event
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;