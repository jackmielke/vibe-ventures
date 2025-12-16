import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Users, ExternalLink, LogIn, Plus, CalendarIcon, Edit, MoreHorizontal, Trash2, CalendarPlus, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LoginDialog } from "@/components/ui/login-dialog";
import { supabase } from "@/integrations/supabase/client";
import { format, isAfter, isBefore, parseISO } from "date-fns";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { generateGoogleCalendarUrl, downloadICalFile, type CalendarEvent } from "@/lib/calendar-utils";
import { updatePageMetadata, createStructuredData, getDefaultEventImage } from "@/lib/seo-utils";
import { ImageUpload } from "@/components/ui/image-upload";
import { StarCursorTrail } from "@/components/ui/star-cursor-trail";
import PublicNav from "@/components/PublicNav";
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
  tags?: string[];
  communities?: {
    name: string;
  };
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [userAttendance, setUserAttendance] = useState<{
    [eventId: string]: string;
  }>({});
  const [createLoading, setCreateLoading] = useState(false);
  const [publicUserId, setPublicUserId] = useState<string | null>(null);
  const [userIdLoading, setUserIdLoading] = useState(false);
  const [timeFilter, setTimeFilter] = useState<"upcoming" | "past" | "all">("upcoming");
  const [eventTypeFilter, setEventTypeFilter] = useState<string>("all");
  const navigate = useNavigate();
  const { toast } = useToast();

  // Update page metadata on mount
  useEffect(() => {
    updatePageMetadata({
      title: 'Events - Vibe Ventures',
      description: 'Join the Vibe community for coding sessions, workshops, buildathons, and innovative gatherings worldwide.',
      image: '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png',
      url: `${window.location.origin}/events`,
      type: 'website'
    });
  }, []);

  // Form state for new event
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_location: '',
    event_type: 'in-person',
    max_attendees: '',
    is_public: true,
    registration_required: true,
    event_image_url: ''
  });
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [startTime, setStartTime] = useState('12:00');
  const [endTime, setEndTime] = useState('14:00');
  
  useEffect(() => {
    if (startDate && !endDate) {
      setEndDate(startDate);
    }
  }, [startDate]);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (publicUserId && events.length > 0) {
      setEvents([...events]);
    }
  }, [publicUserId]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setTimeout(() => {
        fetchEvents();
      }, 0);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      fetchEvents();
    });

    return () => subscription.unsubscribe();
  }, []);

  const getPublicUserId = async (authUser: User) => {
    if (userIdLoading || publicUserId) return;
    setUserIdLoading(true);
    try {
      const { data: publicUser } = await supabase.from('users').select('id').eq('auth_user_id', authUser.id).maybeSingle();
      if (publicUser) {
        setPublicUserId(publicUser.id);
      }
    } catch (error) {
      console.error('Error fetching public user ID:', error);
    } finally {
      setUserIdLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select(`*, communities!inner(name)`)
        .in('event_status', ['published', 'completed'])
        .eq('is_public', true)
        .order('event_start_time', { ascending: true });

      if (error) throw error;
      setEvents(data || []);

      if (user && publicUserId) {
        await fetchUserAttendance(data || []);
      } else if (user && !publicUserId && !userIdLoading) {
        await getPublicUserId(user);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      toast({
        title: "Error",
        description: "Failed to load events",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchUserAttendance = async (eventsList: Event[]) => {
    try {
      const { data, error } = await supabase
        .from('event_attendees')
        .select('event_id, rsvp_status')
        .eq('user_id', publicUserId)
        .in('event_id', eventsList.map(e => e.id));

      if (error) throw error;
      const attendanceMap: { [eventId: string]: string } = {};
      data?.forEach(attendance => {
        attendanceMap[attendance.event_id] = attendance.rsvp_status;
      });
      setUserAttendance(attendanceMap);
    } catch (error) {
      console.error('Error fetching user attendance:', error);
    }
  };

  const handleRSVP = async (eventId: string) => {
    if (!user || !publicUserId) {
      setShowLoginDialog(true);
      return;
    }
    try {
      const currentStatus = userAttendance[eventId];
      const newStatus = currentStatus === 'yes' ? 'no' : 'yes';
      const { error } = await supabase
        .from('event_attendees')
        .upsert({
          event_id: eventId,
          user_id: publicUserId,
          rsvp_status: newStatus
        });

      if (error) throw error;
      setUserAttendance(prev => ({ ...prev, [eventId]: newStatus }));
      toast({
        title: newStatus === 'yes' ? "RSVP Confirmed!" : "RSVP Cancelled",
        description: newStatus === 'yes' ? "You're registered for this event" : "Your registration has been cancelled"
      });
      fetchEvents();
    } catch (error) {
      console.error('Error updating RSVP:', error);
      toast({
        title: "Error",
        description: "Failed to update RSVP status",
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      event_location: '',
      event_type: 'in-person',
      max_attendees: '',
      is_public: true,
      registration_required: true,
      event_image_url: ''
    });
    setStartDate(undefined);
    setEndDate(undefined);
    setStartTime('12:00');
    setEndTime('14:00');
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!user || !publicUserId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to delete events.",
        variant: "destructive"
      });
      return;
    }

    if (!window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
      return;
    }

    try {
      const { data, error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId)
        .eq('created_by', publicUserId)
        .select();

      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('No event was deleted. You may not have permission to delete this event.');
      }

      toast({
        title: "Event deleted successfully!",
        description: "The event has been removed."
      });
      fetchEvents();
    } catch (error: any) {
      console.error('Error deleting event:', error);
      toast({
        title: "Failed to delete event",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  const getUserInitials = (user: User) => {
    const name = user.user_metadata?.name || user.email?.split('@')[0] || 'U';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !startDate || !endDate) return;
    setCreateLoading(true);
    
    try {
      let { data: publicUser, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single();

      if (userError && userError.code === 'PGRST116') {
        const { data: newUser, error: createUserError } = await supabase
          .from('users')
          .insert([{
            auth_user_id: user.id,
            email: user.email,
            name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
            universal_id: Math.random().toString(36).substring(2, 10)
          }])
          .select('id')
          .single();

        if (createUserError) {
          toast({
            title: "Unable to create event",
            description: "Failed to set up user profile. Please try again.",
            variant: "destructive"
          });
          return;
        }
        publicUser = newUser;
      } else if (userError) {
        toast({
          title: "Unable to create event",
          description: "Failed to verify user profile. Please try again.",
          variant: "destructive"
        });
        return;
      }

      const startDateStr = format(startDate, 'yyyy-MM-dd');
      const endDateStr = format(endDate, 'yyyy-MM-dd');
      const startDateTime = new Date(`${startDateStr}T${startTime}:00`);
      const endDateTime = new Date(`${endDateStr}T${endTime}:00`);

      const eventData = {
        title: formData.title,
        description: formData.description,
        event_start_time: startDateTime.toISOString(),
        event_end_time: endDateTime.toISOString(),
        event_location: formData.event_location,
        event_type: formData.event_type,
        max_attendees: formData.max_attendees ? parseInt(formData.max_attendees) : null,
        is_public: formData.is_public,
        registration_required: formData.registration_required,
        event_status: 'published',
        community_id: '4202857f-13fd-4407-8906-3f8ffe63e510',
        created_by: publicUser?.id,
        event_image_url: formData.event_image_url || null
      };

      const { error } = await supabase.from('events').insert([eventData]);

      if (error) throw error;
      toast({
        title: "Event created successfully!",
        description: "Your event is now visible to the community."
      });
      resetForm();
      setShowCreateDialog(false);
      fetchEvents();
    } catch (error: any) {
      console.error('Error creating event:', error);
      toast({
        title: "Failed to create event",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setCreateLoading(false);
    }
  };

  const formatEventTime = (startTime: string, endTime: string) => {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const date = format(start, 'EEEE, MMMM d, yyyy');
    const time = `${format(start, 'h:mm a')} - ${format(end, 'h:mm a')}`;
    return { date, time };
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'virtual':
        return 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50';
      case 'in-person':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50';
      default:
        return 'bg-zinc-500/20 text-zinc-300 border border-zinc-500/50';
    }
  };

  // Filter events based on time and type
  const filteredEvents = events.filter(event => {
    const now = new Date();
    const eventDate = new Date(event.event_start_time);
    
    // Time filter
    if (timeFilter === "upcoming" && isBefore(eventDate, now)) return false;
    if (timeFilter === "past" && isAfter(eventDate, now)) return false;
    
    // Type filter
    if (eventTypeFilter !== "all" && event.event_type !== eventTypeFilter) return false;
    
    return true;
  });

  // Sort: upcoming ascending, past descending
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    const dateA = new Date(a.event_start_time).getTime();
    const dateB = new Date(b.event_start_time).getTime();
    if (timeFilter === "past") {
      return dateB - dateA;
    }
    return dateA - dateB;
  });

  const upcomingCount = events.filter(e => isAfter(new Date(e.event_start_time), new Date())).length;
  const pastCount = events.filter(e => isBefore(new Date(e.event_start_time), new Date())).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="h-8 bg-white/10 rounded w-48 mx-auto mb-4"></div>
          <div className="h-4 bg-white/10 rounded w-32 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <StarCursorTrail />
      <PublicNav title="Events" />
      
      {/* Sub Header with filters and actions */}
      <div className="pt-16 border-b border-white/20 sticky top-16 z-40 bg-black/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            
            <div className="flex items-center gap-3">
              {user && (
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-white text-black hover:bg-white/90 font-bold uppercase text-xs">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md bg-zinc-900 border-white/20 text-white">
                    <DialogHeader>
                      <DialogTitle>Create New Event</DialogTitle>
                      <DialogDescription className="text-white/60">
                        Fill out the details below to create a new community event.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreateEvent} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Event Title</Label>
                        <Input 
                          id="title" 
                          value={formData.title} 
                          onChange={e => setFormData({ ...formData, title: e.target.value })} 
                          placeholder="Enter event title" 
                          required 
                          className="bg-black border-white/20"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea 
                          id="description" 
                          value={formData.description} 
                          onChange={e => setFormData({ ...formData, description: e.target.value })} 
                          placeholder="Describe your event" 
                          rows={3}
                          className="bg-black border-white/20"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-black border-white/20", !startDate && "text-white/60")}>
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-zinc-900 border-white/20" align="start">
                              <CalendarComponent mode="single" selected={startDate} onSelect={setStartDate} disabled={date => date < new Date()} initialFocus className="p-3 pointer-events-auto" />
                            </PopoverContent>
                          </Popover>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Start Time</Label>
                          <Select value={startTime} onValueChange={setStartTime}>
                            <SelectTrigger className="bg-black border-white/20">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-zinc-900 border-white/20">
                              {Array.from({ length: 24 }, (_, i) => {
                                const hour = i.toString().padStart(2, '0');
                                return (
                                  <div key={i}>
                                    <SelectItem value={`${hour}:00`}>{`${hour}:00`}</SelectItem>
                                    <SelectItem value={`${hour}:30`}>{`${hour}:30`}</SelectItem>
                                  </div>
                                );
                              })}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label>End Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-black border-white/20", !endDate && "text-white/60")}>
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-zinc-900 border-white/20" align="start">
                              <CalendarComponent mode="single" selected={endDate} onSelect={setEndDate} disabled={date => date < new Date()} initialFocus className="p-3 pointer-events-auto" />
                            </PopoverContent>
                          </Popover>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>End Time</Label>
                          <Select value={endTime} onValueChange={setEndTime}>
                            <SelectTrigger className="bg-black border-white/20">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-zinc-900 border-white/20">
                              {Array.from({ length: 24 }, (_, i) => {
                                const hour = i.toString().padStart(2, '0');
                                return (
                                  <div key={i}>
                                    <SelectItem value={`${hour}:00`}>{`${hour}:00`}</SelectItem>
                                    <SelectItem value={`${hour}:30`}>{`${hour}:30`}</SelectItem>
                                  </div>
                                );
                              })}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input 
                          id="location" 
                          value={formData.event_location} 
                          onChange={e => setFormData({ ...formData, event_location: e.target.value })} 
                          placeholder="Enter location or meeting link"
                          className="bg-black border-white/20"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Event Type</Label>
                          <Select value={formData.event_type} onValueChange={value => setFormData({ ...formData, event_type: value })}>
                            <SelectTrigger className="bg-black border-white/20">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-zinc-900 border-white/20">
                              <SelectItem value="in-person">In-Person</SelectItem>
                              <SelectItem value="virtual">Virtual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Max Attendees</Label>
                          <Input 
                            type="number" 
                            value={formData.max_attendees} 
                            onChange={e => setFormData({ ...formData, max_attendees: e.target.value })} 
                            placeholder="Optional" 
                            min="1"
                            className="bg-black border-white/20"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Cover Image</Label>
                        <ImageUpload
                          value={formData.event_image_url}
                          onChange={(url) => setFormData({ ...formData, event_image_url: url })}
                          aspectRatio={16/9}
                          maxWidth={600}
                          maxHeight={338}
                          placeholder="Upload a cover image"
                          bucket="event-images"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => { resetForm(); setShowCreateDialog(false); }} className="border-white/20">
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createLoading} className="bg-white text-black hover:bg-white/90">
                          {createLoading ? "Creating..." : "Create Event"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              )}
              
              {user ? (
                <Avatar className="w-8 h-8 border border-white/20">
                  <AvatarImage src={user.user_metadata?.avatar_url} />
                  <AvatarFallback className="text-xs bg-white/10">{getUserInitials(user)}</AvatarFallback>
                </Avatar>
              ) : (
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => setShowLoginDialog(true)}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Community Events
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Join buildathons, workshops, and gatherings with the Vibe community worldwide.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center items-center">
          {/* Time Filter Tabs */}
          <div className="flex border border-white/20 rounded-lg overflow-hidden">
            <button
              onClick={() => setTimeFilter("upcoming")}
              className={cn(
                "px-4 py-2 text-sm font-bold uppercase transition-colors",
                timeFilter === "upcoming" ? "bg-white text-black" : "bg-transparent text-white hover:bg-white/10"
              )}
            >
              Upcoming ({upcomingCount})
            </button>
            <button
              onClick={() => setTimeFilter("past")}
              className={cn(
                "px-4 py-2 text-sm font-bold uppercase transition-colors border-l border-white/20",
                timeFilter === "past" ? "bg-white text-black" : "bg-transparent text-white hover:bg-white/10"
              )}
            >
              Past ({pastCount})
            </button>
            <button
              onClick={() => setTimeFilter("all")}
              className={cn(
                "px-4 py-2 text-sm font-bold uppercase transition-colors border-l border-white/20",
                timeFilter === "all" ? "bg-white text-black" : "bg-transparent text-white hover:bg-white/10"
              )}
            >
              All ({events.length})
            </button>
          </div>

          {/* Type Filter */}
          <Select value={eventTypeFilter} onValueChange={setEventTypeFilter}>
            <SelectTrigger className="w-[160px] bg-black border-white/20">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-white/20">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              <SelectItem value="virtual">Virtual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Events Grid */}
        {sortedEvents.length === 0 ? (
          <div className="text-center py-16 border border-white/20 rounded-lg">
            <Calendar className="w-16 h-16 text-white/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold uppercase mb-2">No {timeFilter} events</h3>
            <p className="text-white/60">
              {timeFilter === "upcoming" ? "Check back soon for exciting new events!" : "No past events to show."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedEvents.map(event => {
              const { date, time } = formatEventTime(event.event_start_time, event.event_end_time);
              const isOwner = publicUserId && publicUserId === event.created_by;
              const isPast = isBefore(new Date(event.event_start_time), new Date());

              return (
                <Card 
                  key={event.id} 
                  className={cn(
                    "group border-2 border-white/20 bg-black hover:border-white/60 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col",
                    isPast && "opacity-70"
                  )}
                  onClick={() => navigate(`/events/${event.id}`)}
                >
                  <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 relative">
                    {event.event_image_url ? (
                      <img 
                        src={event.event_image_url} 
                        alt={event.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Calendar className="w-12 h-12 text-white/20" />
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-3 flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={getEventTypeColor(event.event_type)}>
                          {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                        </Badge>
                        {isPast && (
                          <Badge className="bg-zinc-800 text-zinc-400 border border-zinc-600">
                            Past
                          </Badge>
                        )}
                      </div>
                      
                      {isOwner && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0 text-white/60 hover:text-white"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-zinc-900 border-white/20">
                            <DropdownMenuItem 
                              onClick={e => { e.stopPropagation(); setEditingEvent(event); }}
                              className="text-white"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Event
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={e => { e.stopPropagation(); handleDeleteEvent(event.id); }} 
                              className="text-red-400"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Event
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-white/60 text-sm line-clamp-2">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-white/80">
                        <Calendar className="w-4 h-4 text-cyan-400" />
                        <span>{date}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-white/80">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>{time}</span>
                      </div>
                      
                      {event.event_location && (
                        <div className="flex items-center gap-2 text-sm text-white/80">
                          <MapPin className="w-4 h-4 text-cyan-400" />
                          <span className="truncate">
                            {user ? event.event_location : 'Sign in to view location'}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm text-white/80">
                        <Users className="w-4 h-4 text-cyan-400" />
                        <span>
                          {event.current_attendees} 
                          {event.max_attendees ? ` / ${event.max_attendees}` : ''} attending
                        </span>
                      </div>
                    </div>
                    
                    {!isPast && (
                      <div className="flex gap-2 mt-4">
                        {user ? (
                          <>
                            <Button 
                              className={cn(
                                "flex-1 font-bold uppercase text-xs",
                                userAttendance[event.id] === 'yes' 
                                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/30" 
                                  : "bg-white text-black hover:bg-white/90"
                              )}
                              onClick={(e) => { e.stopPropagation(); handleRSVP(event.id); }} 
                            >
                              {userAttendance[event.id] === 'yes' ? 'RSVP\'d ✓' : 'RSVP'}
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  size="icon" 
                                  className="shrink-0 border-white/20 text-white hover:bg-white/10"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <CalendarPlus className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-zinc-900 border-white/20">
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const calendarEvent: CalendarEvent = {
                                      title: event.title,
                                      description: event.description || '',
                                      location: event.event_location || '',
                                      startTime: event.event_start_time,
                                      endTime: event.event_end_time
                                    };
                                    window.open(generateGoogleCalendarUrl(calendarEvent), '_blank');
                                  }}
                                  className="text-white"
                                >
                                  <CalendarPlus className="h-4 w-4 mr-2" />
                                  Add to Google Calendar
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const calendarEvent: CalendarEvent = {
                                      title: event.title,
                                      description: event.description || '',
                                      location: event.event_location || '',
                                      startTime: event.event_start_time,
                                      endTime: event.event_end_time
                                    };
                                    downloadICalFile(calendarEvent);
                                  }}
                                  className="text-white"
                                >
                                  <Calendar className="h-4 w-4 mr-2" />
                                  Download iCal
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </>
                        ) : (
                          <Button 
                            className="flex-1 border-white/20 text-white hover:bg-white/10" 
                            variant="outline"
                            onClick={(e) => { e.stopPropagation(); setShowLoginDialog(true); }}
                          >
                            <LogIn className="w-4 h-4 mr-2" />
                            Sign in to RSVP
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
      
      <LoginDialog 
        open={showLoginDialog} 
        onOpenChange={setShowLoginDialog} 
        redirectTo="/events" 
        context="events" 
      />
    </div>
  );
};

export default Events;