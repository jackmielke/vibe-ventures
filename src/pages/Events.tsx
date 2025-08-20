import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Users, ExternalLink, LogIn, Plus, CalendarIcon, Edit, MoreHorizontal, Trash2, CalendarPlus } from "lucide-react";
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
import { format, isAfter, parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { generateGoogleCalendarUrl, downloadICalFile, type CalendarEvent } from "@/lib/calendar-utils";
import { updatePageMetadata, createStructuredData, getDefaultEventImage } from "@/lib/seo-utils";
import { ImageUpload } from "@/components/ui/image-upload";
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
  const [activeTab, setActiveTab] = useState("vibecode");
  const navigate = useNavigate();
  const { toast } = useToast();

  // Update page metadata on mount and tab change
  useEffect(() => {
    updateEventsPageMetadata(activeTab);
  }, [activeTab, events]);

  const updateEventsPageMetadata = (tab: string) => {
    const isVibecode = tab === 'vibecode';
    const title = isVibecode 
      ? 'Vibe Code Residency Events - Coding Sessions & Workshops'
      : 'SuperConnector Network Events - Global Community Gatherings';
    
    const description = isVibecode
      ? 'Join the Vibe Code community for coding sessions, workshops, and innovative gatherings that bring creators together. RSVP for upcoming events and connect with fellow developers.'
      : 'Discover events across the entire SuperConnector network of communities and residencies. Connect with innovators, creators, and entrepreneurs worldwide.';

    const image = events.length > 0 && events[0].event_image_url 
      ? events[0].event_image_url 
      : '/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png';
    const url = `${window.location.origin}/events`;

    // Update page metadata
    updatePageMetadata({
      title,
      description,
      image,
      url,
      type: 'website'
    });

    // Structured data for events page
    if (events.length > 0) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization", 
        "name": isVibecode ? "Vibe Code Residency" : "SuperConnector Network",
        "description": description,
        "url": url,
        "logo": `${window.location.origin}/favicon.ico`,
        "event": events.slice(0, 5).map(event => ({
          "@type": "Event",
          "name": event.title,
          "startDate": event.event_start_time,
          "endDate": event.event_end_time,
          "location": event.event_location,
          "image": event.event_image_url || image
        }))
      };

      createStructuredData(structuredData, 'events-structured-data');
    }
  };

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
  
  // Auto-set end date when start date changes (for one-day events by default)
  useEffect(() => {
    if (startDate && !endDate) {
      setEndDate(startDate);
    }
  }, [startDate]);
  useEffect(() => {
    // Fetch events when activeTab changes
    fetchEvents(activeTab === "all");
  }, [activeTab]);

  // Refetch events when publicUserId changes to update isOwner checks
  useEffect(() => {
    if (publicUserId && events.length > 0) {
      // Force a re-render by setting events again (this will trigger isOwner recalculation)
      setEvents([...events]);
    }
  }, [publicUserId]);
  useEffect(() => {
    // Set up auth state listener
    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      // Fetch events whenever auth state changes, regardless of user status
      setTimeout(() => {
        fetchEvents(activeTab === "all");
      }, 0);
    });

    // Check for existing session on mount and fetch events immediately
    supabase.auth.getSession().then(({
      data: {
        session
      }
    }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      // Always fetch events, even for anonymous users
      fetchEvents(activeTab === "all");
    });

    return () => subscription.unsubscribe();
  }, [activeTab]);
  const getPublicUserId = async (authUser: User) => {
    if (userIdLoading || publicUserId) return; // Prevent multiple calls

    setUserIdLoading(true);
    try {
      const {
        data: publicUser
      } = await supabase.from('users').select('id').eq('auth_user_id', authUser.id).maybeSingle();
      console.log('Public user lookup:', {
        authUserId: authUser.id,
        publicUser,
        foundPublicUserId: publicUser?.id
      });
      if (publicUser) {
        setPublicUserId(publicUser.id);
      }
    } catch (error) {
      console.error('Error fetching public user ID:', error);
    } finally {
      setUserIdLoading(false);
    }
  };
  const fetchEvents = async (allEvents = false) => {
    try {
      let query = supabase.from('events').select(`
        *,
        communities!inner(name)
      `).eq('event_status', 'published').eq('is_public', true);

      // Filter by Vibecode community by default
      if (!allEvents) {
        query = query.eq('community_id', '4202857f-13fd-4407-8906-3f8ffe63e510');
      }
      const {
        data,
        error
      } = await query.order('event_start_time', {
        ascending: true
      });
      if (error) throw error;
      setEvents(data || []);

      // Fetch user's RSVP status for each event if logged in
      if (user && publicUserId) {
        await fetchUserAttendance(data || []);
      } else if (user && !publicUserId && !userIdLoading) {
        // If user is logged in but we don't have publicUserId yet, get it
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
      const {
        data,
        error
      } = await supabase.from('event_attendees').select('event_id, rsvp_status').eq('user_id', publicUserId).in('event_id', eventsList.map(e => e.id));
      if (error) throw error;
      const attendanceMap: {
        [eventId: string]: string;
      } = {};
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
      const {
        error
      } = await supabase.from('event_attendees').upsert({
        event_id: eventId,
        user_id: publicUserId,
        rsvp_status: newStatus
      });
      if (error) throw error;
      setUserAttendance(prev => ({
        ...prev,
        [eventId]: newStatus
      }));
      toast({
        title: newStatus === 'yes' ? "RSVP Confirmed!" : "RSVP Cancelled",
        description: newStatus === 'yes' ? "You're registered for this event" : "Your registration has been cancelled"
      });

      // Refresh events to update attendee count
      fetchEvents(activeTab === "all");
    } catch (error) {
      console.error('Error updating RSVP:', error);
      toast({
        title: "Error",
        description: "Failed to update RSVP status",
        variant: "destructive"
      });
    }
  };
  const handleSignIn = () => {
    setShowLoginDialog(true);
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
  const handleEditEvent = async (eventId: string, updatedData: any) => {
    if (!user || !publicUserId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to edit events.",
        variant: "destructive"
      });
      return;
    }
    console.log('Attempting to edit event:', {
      eventId,
      publicUserId,
      updatedData
    });
    setCreateLoading(true);
    try {
      const {
        data,
        error
      } = await supabase.from('events').update(updatedData).eq('id', eventId).eq('created_by', publicUserId) // Ensure user can only edit their own events
      .select();
      console.log('Edit result:', {
        data,
        error
      });
      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('No event was updated. You may not have permission to edit this event.');
      }
      toast({
        title: "Event updated successfully!",
        description: "Your changes have been saved."
      });
      setEditingEvent(null);
      console.log('Refreshing events after update...');
      // Force a fresh fetch by clearing state first
      setEvents([]);
      await fetchEvents(activeTab === "all"); // Refresh the events list
      console.log('Events refreshed successfully');
    } catch (error: any) {
      console.error('Error updating event:', error);
      toast({
        title: "Failed to update event",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setCreateLoading(false);
    }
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

    // Confirm deletion
    if (!window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
      return;
    }
    console.log('Attempting to delete event:', {
      eventId,
      publicUserId,
      userAuthId: user.id
    });
    try {
      const {
        data,
        error
      } = await supabase.from('events').delete().eq('id', eventId).eq('created_by', publicUserId) // Ensure user can only delete their own events
      .select();
      console.log('Delete result:', {
        data,
        error
      });
      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('No event was deleted. You may not have permission to delete this event.');
      }
      toast({
        title: "Event deleted successfully!",
        description: "The event has been removed."
      });
      fetchEvents(activeTab === "all"); // Refresh the events list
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
      // First, get or create the user in the public users table
      let {
        data: publicUser,
        error: userError
      } = await supabase.from('users').select('id').eq('auth_user_id', user.id).single();
      if (userError && userError.code === 'PGRST116') {
        // User doesn't exist in public users table, create them
        const {
          data: newUser,
          error: createUserError
        } = await supabase.from('users').insert([{
          auth_user_id: user.id,
          email: user.email,
          name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
          universal_id: Math.random().toString(36).substring(2, 10) // Generate random 8-char ID
        }]).select('id').single();
        if (createUserError) {
          console.error('Error creating user:', createUserError);
          toast({
            title: "Unable to create event",
            description: "Failed to set up user profile. Please try again.",
            variant: "destructive"
          });
          return;
        }
        publicUser = newUser;
      } else if (userError) {
        console.error('Error fetching user:', userError);
        toast({
          title: "Unable to create event",
          description: "Failed to verify user profile. Please try again.",
          variant: "destructive"
        });
        return;
      }

      // Now ensure user is a member of the community
      const {
        data: membership,
        error: membershipError
      } = await supabase.from('community_members').select('id').eq('community_id', '4202857f-13fd-4407-8906-3f8ffe63e510').eq('user_id', user.id).single();
      if (membershipError && membershipError.code === 'PGRST116') {
        // User is not a member, add them to the community
        const {
          error: joinError
        } = await supabase.from('community_members').insert([{
          community_id: '4202857f-13fd-4407-8906-3f8ffe63e510',
          user_id: user.id,
          role: 'member'
        }]);
        if (joinError) {
          console.error('Error joining community:', joinError);
          toast({
            title: "Unable to create event",
            description: "Failed to join community. Please try again.",
            variant: "destructive"
          });
          return;
        }
      }

      // Combine date and time for start and end - keep in local timezone
      const [startHour, startMinute] = startTime.split(':');
      const [endHour, endMinute] = endTime.split(':');
      
      // Format as local datetime string to avoid timezone shifts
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
        // Vibe Code community ID
        created_by: publicUser!.id,
        // Use the public user ID, not the auth user ID
        current_attendees: 0,
        event_image_url: formData.event_image_url
      };
      const {
        error
      } = await supabase.from('events').insert([eventData]);
      if (error) throw error;
      toast({
        title: "Event created successfully!",
        description: "Your event is now live and visible to the community."
      });
      resetForm();
      setShowCreateDialog(false);
      fetchEvents(activeTab === "all"); // Refresh the events list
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
    return <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>;
  }
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      {user && <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-semibold">Events</h1>
              </div>
              
              <div className="flex items-center space-x-3">
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create New Event</DialogTitle>
                      <DialogDescription>
                        Fill out the details below to create a new community event.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreateEvent} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Event Title</Label>
                        <Input id="title" value={formData.title} onChange={e => setFormData({
                      ...formData,
                      title: e.target.value
                    })} placeholder="Enter event title" required />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" value={formData.description} onChange={e => setFormData({
                      ...formData,
                      description: e.target.value
                    })} placeholder="Describe your event" rows={3} />
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-4">
                          <Label className="text-base font-medium">Event Start</Label>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <Label htmlFor="start_date" className="text-sm">Date</Label>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                  <CalendarComponent mode="single" selected={startDate} onSelect={setStartDate} disabled={date => date < new Date()} initialFocus className="p-3 pointer-events-auto" />
                                </PopoverContent>
                              </Popover>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="start_time" className="text-sm">Time</Label>
                              <Select value={startTime} onValueChange={setStartTime}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({
                                length: 24
                              }, (_, i) => {
                                const hour = i.toString().padStart(2, '0');
                                return <div key={i}>
                                        <SelectItem value={`${hour}:00`}>{`${hour}:00`}</SelectItem>
                                        <SelectItem value={`${hour}:30`}>{`${hour}:30`}</SelectItem>
                                      </div>;
                              })}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <Label className="text-base font-medium">Event End</Label>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <Label htmlFor="end_date" className="text-sm">Date</Label>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !endDate && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                  <CalendarComponent mode="single" selected={endDate} onSelect={setEndDate} disabled={date => date < new Date()} initialFocus className="p-3 pointer-events-auto" />
                                </PopoverContent>
                              </Popover>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="end_time" className="text-sm">Time</Label>
                              <Select value={endTime} onValueChange={setEndTime}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({
                                length: 24
                              }, (_, i) => {
                                const hour = i.toString().padStart(2, '0');
                                return <div key={i}>
                                        <SelectItem value={`${hour}:00`}>{`${hour}:00`}</SelectItem>
                                        <SelectItem value={`${hour}:30`}>{`${hour}:30`}</SelectItem>
                                      </div>;
                              })}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" value={formData.event_location} onChange={e => setFormData({
                      ...formData,
                      event_location: e.target.value
                    })} placeholder="Enter location or meeting link" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="event_type">Event Type</Label>
                          <Select value={formData.event_type} onValueChange={value => setFormData({
                        ...formData,
                        event_type: value
                      })}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="in-person">In-Person</SelectItem>
                              <SelectItem value="virtual">Virtual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="max_attendees">Max Attendees</Label>
                          <Input id="max_attendees" type="number" value={formData.max_attendees} onChange={e => setFormData({
                        ...formData,
                        max_attendees: e.target.value
                      })} placeholder="Optional" min="1" />
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="registration_required" checked={formData.registration_required} onChange={e => setFormData({
                      ...formData,
                      registration_required: e.target.checked
                    })} className="rounded border border-input" />
                        <Label htmlFor="registration_required">Registration Required</Label>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="event_image">Cover Image</Label>
                        <ImageUpload
                          value={formData.event_image_url}
                          onChange={(url) => setFormData({
                            ...formData,
                            event_image_url: url
                          })}
                          aspectRatio={16/9}
                          maxWidth={600}
                          maxHeight={338}
                          placeholder="Upload a cover image for your event"
                          bucket="event-images"
                        />
                      </div>

                      <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => {
                      resetForm();
                      setShowCreateDialog(false);
                    }}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createLoading}>
                          {createLoading ? "Creating..." : "Create Event"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.user_metadata?.avatar_url} />
                  <AvatarFallback className="text-xs">
                    {getUserInitials(user)}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </header>}
      
      {/* Edit Event Dialog */}
      {editingEvent && (() => {
        // Parse the existing event times for the edit form
        const startDateTime = new Date(editingEvent.event_start_time);
        const endDateTime = new Date(editingEvent.event_end_time);
        const editStartDate = startDateTime;
        const editEndDate = endDateTime;
        const editStartTime = `${startDateTime.getHours().toString().padStart(2, '0')}:${startDateTime.getMinutes().toString().padStart(2, '0')}`;
        const editEndTime = `${endDateTime.getHours().toString().padStart(2, '0')}:${endDateTime.getMinutes().toString().padStart(2, '0')}`;

        return (
          <Dialog open={!!editingEvent} onOpenChange={() => setEditingEvent(null)}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Event</DialogTitle>
                <DialogDescription>
                  Update the details for your event.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={e => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                
                // Get the updated dates and times
                const startDateInput = formData.get('start_date') as string;
                const endDateInput = formData.get('end_date') as string;
                const startTimeInput = formData.get('start_time') as string;
                const endTimeInput = formData.get('end_time') as string;
                
                // Combine date and time - keep in local timezone
                const [startHour, startMinute] = startTimeInput.split(':');
                const [endHour, endMinute] = endTimeInput.split(':');
                
                // Format as local datetime string to avoid timezone shifts
                const updatedStartDateTime = new Date(`${startDateInput}T${startTimeInput}:00`);
                const updatedEndDateTime = new Date(`${endDateInput}T${endTimeInput}:00`);
                
                const updates = {
                  title: formData.get('title') as string,
                  description: formData.get('description') as string,
                  event_location: formData.get('location') as string,
                  event_type: formData.get('event_type') as string,
                  max_attendees: formData.get('max_attendees') ? parseInt(formData.get('max_attendees') as string) : null,
                  event_start_time: updatedStartDateTime.toISOString(),
                  event_end_time: updatedEndDateTime.toISOString(),
                  event_image_url: editingEvent.event_image_url || ''
                };
                handleEditEvent(editingEvent.id, updates);
              }} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit_title">Event Title</Label>
                  <Input id="edit_title" name="title" defaultValue={editingEvent.title} placeholder="Enter event title" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit_description">Description</Label>
                  <Textarea id="edit_description" name="description" defaultValue={editingEvent.description} placeholder="Describe your event" rows={3} />
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-base font-medium">Event Start</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="edit_start_date" className="text-sm">Date</Label>
                        <Input 
                          id="edit_start_date" 
                          name="start_date" 
                          type="date" 
                          defaultValue={editStartDate.toISOString().split('T')[0]}
                          required 
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="edit_start_time" className="text-sm">Time</Label>
                        <Input 
                          id="edit_start_time" 
                          name="start_time" 
                          type="time" 
                          defaultValue={editStartTime}
                          required 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-medium">Event End</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="edit_end_date" className="text-sm">Date</Label>
                        <Input 
                          id="edit_end_date" 
                          name="end_date" 
                          type="date" 
                          defaultValue={editEndDate.toISOString().split('T')[0]}
                          required 
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="edit_end_time" className="text-sm">Time</Label>
                        <Input 
                          id="edit_end_time" 
                          name="end_time" 
                          type="time" 
                          defaultValue={editEndTime}
                          required 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit_location">Location</Label>
                  <Input id="edit_location" name="location" defaultValue={editingEvent.event_location} placeholder="Enter location or meeting link" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit_cover_image">Cover Image</Label>
                  <div className="max-w-md">
                    <ImageUpload
                      value={editingEvent.event_image_url || ''}
                      onChange={(url) => {
                        setEditingEvent(prev => prev ? {...prev, event_image_url: url} : null);
                      }}
                      aspectRatio={16/9}
                      maxWidth={400}
                      maxHeight={225}
                      placeholder="Upload a cover image for your event"
                      bucket="event-images"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit_event_type">Event Type</Label>
                    <Select name="event_type" defaultValue={editingEvent.event_type}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in-person">In-Person</SelectItem>
                        <SelectItem value="virtual">Virtual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit_max_attendees">Max Attendees</Label>
                    <Input id="edit_max_attendees" name="max_attendees" type="number" defaultValue={editingEvent.max_attendees?.toString() || ''} placeholder="Optional" min="1" />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setEditingEvent(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createLoading}>
                    {createLoading ? "Updating..." : "Update Event"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        );
      })()}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section with Tabs */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">Upcoming Events</h1>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="vibecode" className="text-sm">Vibe Code Residency</TabsTrigger>
              <TabsTrigger value="all" className="text-sm">SuperConnector Events</TabsTrigger>
            </TabsList>
            <TabsContent value="vibecode" className="mt-6">
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join the Vibe Code community for coding sessions, workshops, and innovative gatherings that bring creators together.
              </p>
            </TabsContent>
            <TabsContent value="all" className="mt-6">
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover events across the entire SuperConnector network of communities and residencies.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No upcoming events</h3>
            <p className="text-muted-foreground">Check back soon for exciting new events!</p>
          </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => {
          const {
            date,
            time
          } = formatEventTime(event.event_start_time, event.event_end_time);
          const isOwner = publicUserId && publicUserId === event.created_by;
          console.log('Event ownership check:', { 
            eventId: event.id, 
            eventCreatedBy: event.created_by, 
            publicUserId, 
            isOwner 
          });
                  return <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm overflow-hidden cursor-pointer" onClick={() => navigate(`/events/${event.id}`)}>
                  {event.event_image_url && <div className="aspect-video w-full overflow-hidden">
                      <img src={event.event_image_url} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>}
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                          {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                        </Badge>
                        {event.registration_required && <Badge variant="outline" className="text-xs">
                            RSVP Required
                          </Badge>}
                        {activeTab === "all" && event.communities?.name && (
                          <Badge variant="secondary" className="text-xs">
                            {event.communities.name}
                          </Badge>
                        )}
                      </div>
                      
                      {isOwner && <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-background border shadow-md">
                            <DropdownMenuItem onClick={e => {
                      e.stopPropagation();
                      setEditingEvent(event);
                    }}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Event
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={e => {
                      e.stopPropagation();
                      handleDeleteEvent(event.id);
                    }} className="text-destructive focus:text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Event
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>}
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
                      
                      {event.event_location && <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="truncate">
                            {user ? (
                              event.event_location.includes('zoom.us') || event.event_location.includes('meet.google') || event.event_location.includes('teams.microsoft') ? 'Online (Link shared with attendees)' : event.event_location
                            ) : (
                              'Sign in to view location'
                            )}
                          </span>
                        </div>}
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-primary" />
                        <span>
                          {event.current_attendees} 
                          {event.max_attendees ? ` / ${event.max_attendees}` : ''} attending
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      {user ? (
                        <>
                          <Button 
                            className="flex-1 group-hover:bg-primary/90 transition-colors" 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRSVP(event.id);
                            }} 
                            variant={userAttendance[event.id] === 'yes' ? 'secondary' : 'default'}
                          >
                            {userAttendance[event.id] === 'yes' ? 'RSVP\'d ✓' : 'RSVP'}
                            {userAttendance[event.id] !== 'yes' && <ExternalLink className="w-4 h-4 ml-2" />}
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="icon" 
                                className="shrink-0"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <CalendarPlus className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-background border shadow-md">
                              <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation();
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
                                Add to Google Calendar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation();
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
                         </>
                       ) : (
                         <>
                            <Button 
                              className="flex-1" 
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowLoginDialog(true);
                              }} 
                              variant="outline"
                            >
                              <LogIn className="w-4 h-4 mr-2" />
                              Sign in to RSVP
                            </Button>
                         </>
                       )}
                     </div>
                  </CardContent>
                </Card>;
        })}
          </div>}
      </div>
      
      {/* Login Dialog for anonymous users */}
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