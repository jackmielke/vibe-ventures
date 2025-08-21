import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Calendar, Clock, MapPin, Users, ExternalLink, LogIn, ArrowLeft, CalendarPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LoginDialog } from "@/components/ui/login-dialog";
import { supabase } from "@/integrations/supabase/client";
import { format, parseISO } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { generateGoogleCalendarUrl, downloadICalFile, type CalendarEvent } from "@/lib/calendar-utils";
import { updatePageMetadata, resetToDefaultMetadata, createStructuredData, getDefaultEventImage, truncateDescription } from "@/lib/seo-utils";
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
  created_by: string;
  event_image_url?: string;
}

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [userAttendance, setUserAttendance] = useState<string>('');
  const [publicUserId, setPublicUserId] = useState<string | null>(null);
  const [userIdLoading, setUserIdLoading] = useState(false);

  // Update page metadata when event loads
  useEffect(() => {
    if (event) {
      updateEventMetadata(event);
    }
    
    // Cleanup metadata on unmount
    return () => {
      resetToDefaultMetadata();
    };
  }, [event]);

  const updateEventMetadata = (eventData: Event) => {
    const { date, time } = formatEventTime(eventData.event_start_time, eventData.event_end_time);
    const title = `${eventData.title} - Vibe Code Residency`;
    const description = eventData.description 
      ? truncateDescription(eventData.description)
      : `Join us for ${eventData.title} on ${date} at ${time}. RSVP now for this ${eventData.event_type} event.`;
    const image = eventData.event_image_url || '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
    const url = `${window.location.origin}/events/${eventData.id}`;

    console.log('🔍 Updating event metadata:', {
      title,
      description,
      image,
      url,
      eventData: eventData.title
    });

    // Update page metadata
    updatePageMetadata({
      title,
      description,
      image,
      url,
      type: 'event'
    });

    // Verify the meta tags were updated
    setTimeout(() => {
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogDescription = document.querySelector('meta[property="og:description"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      
      console.log('🔍 Verified meta tags in DOM:', {
        ogTitle,
        ogDescription,
        ogImage,
        pageTitle: document.title
      });
    }, 100);

    // Event-specific structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": eventData.title,
      "description": eventData.description,
      "startDate": eventData.event_start_time,
      "endDate": eventData.event_end_time,
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": eventData.event_type === 'virtual' 
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
      "location": eventData.event_type === 'virtual' 
        ? {
            "@type": "VirtualLocation",
            "url": eventData.event_location
          }
        : {
            "@type": "Place",
            "name": eventData.event_location
          },
      "image": [image],
      "organizer": {
        "@type": "Organization",  
        "name": "Vibe Code Residency",
        "url": window.location.origin
      }
    };

    createStructuredData(structuredData, 'event-structured-data');
  };

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      // Fetch user data when auth state changes
      if (session?.user && !userIdLoading) {
        setTimeout(() => {
          getPublicUserId(session.user);
        }, 0);
      }
    });

    // Check for existing session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        getPublicUserId(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);

  useEffect(() => {
    if (event && user && publicUserId) {
      fetchUserAttendance();
    }
  }, [event, user, publicUserId]);

  const getPublicUserId = async (authUser: User) => {
    if (userIdLoading || publicUserId) return;

    setUserIdLoading(true);
    try {
      const { data: publicUser } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', authUser.id)
        .maybeSingle();
      
      if (publicUser) {
        setPublicUserId(publicUser.id);
      }
    } catch (error) {
      console.error('Error fetching public user ID:', error);
    } finally {
      setUserIdLoading(false);
    }
  };

  const fetchEvent = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .eq('event_status', 'published')
        .eq('is_public', true)
        .single();

      if (error) throw error;
      setEvent(data);
    } catch (error) {
      console.error('Error fetching event:', error);
      toast({
        title: "Event not found",
        description: "The event you're looking for doesn't exist or is no longer available.",
        variant: "destructive"
      });
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserAttendance = async () => {
    if (!event || !publicUserId) return;

    try {
      const { data, error } = await supabase
        .from('event_attendees')
        .select('rsvp_status')
        .eq('event_id', event.id)
        .eq('user_id', publicUserId)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') throw error;
      setUserAttendance(data?.rsvp_status || '');
    } catch (error) {
      console.error('Error fetching user attendance:', error);
    }
  };

  const handleRSVP = async () => {
    if (!user || !publicUserId || !event) {
      setShowLoginDialog(true);
      return;
    }

    try {
      const newStatus = userAttendance === 'yes' ? 'no' : 'yes';
      
      // Check if attendance record exists
      const { data: existingAttendance } = await supabase
        .from('event_attendees')
        .select('id')
        .eq('event_id', event.id)
        .eq('user_id', publicUserId)
        .maybeSingle();

      if (existingAttendance) {
        // Update existing record
        const { error } = await supabase
          .from('event_attendees')
          .update({ rsvp_status: newStatus })
          .eq('id', existingAttendance.id);
        
        if (error) throw error;
      } else {
        // Insert new record
        const { error } = await supabase
          .from('event_attendees')
          .insert({
            event_id: event.id,
            user_id: publicUserId,
            rsvp_status: newStatus
          });
        
        if (error) throw error;
      }

      setUserAttendance(newStatus);
      toast({
        title: newStatus === 'yes' ? "RSVP Confirmed!" : "RSVP Cancelled",
        description: newStatus === 'yes' ? "You're registered for this event" : "Your registration has been cancelled"
      });

      // Refresh event data to update attendee count
      fetchEvent();
    } catch (error) {
      console.error('Error updating RSVP:', error);
      toast({
        title: "Error",
        description: "Failed to update RSVP status",
        variant: "destructive"
      });
    }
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

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
            <Button onClick={() => navigate('/events')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const { date, time } = formatEventTime(event.event_start_time, event.event_end_time);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/events')}
          className="mb-6 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-md"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Button>

        {/* Event Detail Card */}
        <Card className="max-w-4xl mx-auto border-0 bg-card/60 backdrop-blur-sm">
          {/* Cover Image */}
          {event.event_image_url && (
            <div className="aspect-video w-full overflow-hidden rounded-t-lg">
              <img 
                src={event.event_image_url} 
                alt={event.title} 
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <CardHeader className="pb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                  {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                </Badge>
              </div>
            </div>
            
            <CardTitle className="text-3xl font-bold leading-tight mb-4">
              {event.title}
            </CardTitle>
            
            {event.description && (
              <p className="text-lg text-muted-foreground leading-relaxed">
                {event.description}
              </p>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Event Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">{date}</p>
                    <p className="text-sm text-muted-foreground">{time}</p>
                  </div>
                </div>
                
                {event.event_location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">
                        {user && userAttendance === 'yes' ? (
                          event.event_location.includes('zoom.us') || 
                          event.event_location.includes('meet.google') || 
                          event.event_location.includes('teams.microsoft') 
                            ? 'Online (Link shared with attendees)' 
                            : event.event_location
                        ) : user ? (
                          'RSVP to view location'
                        ) : (
                          'Sign in to view location'
                        )}
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Attendees</p>
                    <p className="text-sm text-muted-foreground">
                      {event.current_attendees} 
                      {event.max_attendees ? ` / ${event.max_attendees}` : ''} attending
                    </p>
                  </div>
                </div>
              </div>

              {/* RSVP Section */}
              <div className="space-y-4">
                <div className="p-6 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-4">Join this event</h3>
                  
                  {user ? (
                    <div className="space-y-3">
                      <Button 
                        onClick={handleRSVP} 
                        variant={userAttendance === 'yes' ? 'secondary' : 'default'}
                        className="w-full"
                        size="lg"
                      >
                        {userAttendance === 'yes' ? 'RSVP\'d ✓' : 'RSVP'}
                        {userAttendance !== 'yes' && <ExternalLink className="w-4 h-4 ml-2" />}
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="w-full">
                            <CalendarPlus className="h-4 w-4 mr-2" />
                            Add to Calendar
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="center" className="bg-background border shadow-md">
                          <DropdownMenuItem onClick={() => {
                            const calendarEvent: CalendarEvent = {
                              title: event.title,
                              description: event.description || '',
                              location: event.event_location || '',
                              startTime: event.event_start_time,
                              endTime: event.event_end_time
                            };
                            window.open(generateGoogleCalendarUrl(calendarEvent), '_blank');
                          }}>
                            <CalendarPlus className="h-4 w-4 mr-2" />
                            Google Calendar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            const calendarEvent: CalendarEvent = {
                              title: event.title,
                              description: event.description || '',
                              location: event.event_location || '',
                              startTime: event.event_start_time,
                              endTime: event.event_end_time
                            };
                            downloadICalFile(calendarEvent);
                          }}>
                            <Calendar className="h-4 w-4 mr-2" />
                            Download iCal
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Button 
                        onClick={() => setShowLoginDialog(true)} 
                        variant="outline" 
                        className="w-full"
                        size="lg"
                      >
                        <LogIn className="w-4 h-4 mr-2" />
                        Sign in to RSVP
                      </Button>
                      <p className="text-sm text-muted-foreground text-center">
                        Sign in to RSVP and access full event details
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Login Dialog */}
      <LoginDialog 
        open={showLoginDialog} 
        onOpenChange={setShowLoginDialog} 
        redirectTo={`/events/${id}`}
        context="events" 
      />
    </div>
  );
};

export default EventDetail;