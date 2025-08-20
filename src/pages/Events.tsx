import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Users, ExternalLink, LogIn, Plus, CalendarIcon, Edit, MoreHorizontal, Trash2, CalendarPlus, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

const Events = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // State management
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [publicUserId, setPublicUserId] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [userAttendance, setUserAttendance] = useState<{[eventId: string]: string}>({});
  const [activeTab, setActiveTab] = useState<string>("vibecode");
  
  // Community IDs
  const VIBECODE_COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";
  const SUPERCONNECTOR_COMMUNITY_ID = "b59aaee3-5e78-4daf-81ba-18f5e42156a1";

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

  // Date and time state
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState('12:00');
  const [endTime, setEndTime] = useState('14:00');

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      
      if (session?.user) {
        await getPublicUserId(session.user.id);
      } else {
        setPublicUserId(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    fetchEvents(activeTab);
  }, [user, activeTab, publicUserId]);

  const getPublicUserId = async (authUserId: string) => {
    try {
      console.log('🔍 Fetching public user ID for auth user:', authUserId);
      
      // First, let's check if ANY users exist in the table
      const { data: allUsers, error: allUsersError } = await supabase
        .from('users')
        .select('id, auth_user_id, email')
        .limit(5);
      
      console.log('👥 All users in database:', allUsers?.length, 'error:', allUsersError);
      if (allUsers?.length) {
        console.log('👥 Sample users:', allUsers.map(u => ({id: u.id, auth_user_id: u.auth_user_id, email: u.email})));
      }

      const { data, error } = await supabase
        .from('users')
        .select('id, auth_user_id, email')
        .eq('auth_user_id', authUserId)
        .single();

      console.log('🔍 Query result for auth_user_id', authUserId, ':', {data, error});

      if (error) {
        console.error('❌ Error fetching public user ID:', error);
        if (error.code === 'PGRST116') {
          console.log('⚠️ User not found in users table - they may need to complete registration');
        }
        return;
      }

      console.log('✅ Public user ID found:', data?.id);
      setPublicUserId(data?.id || null);
    } catch (error) {
      console.error('❌ Error in getPublicUserId:', error);
    }
  };

  const fetchEvents = async (communityFilter?: string) => {
    try {
      console.log('🔍 fetchEvents started - filter:', communityFilter, 'user:', user?.id, 'publicUserId:', publicUserId);
      
      // First, let's see what events exist without filters
      console.log('📊 Checking all events in database...');
      const { data: allEvents, error: allEventsError } = await supabase
        .from('events')
        .select('*');
      
      console.log('📊 All events count:', allEvents?.length, 'error:', allEventsError);
      if (allEvents?.length) {
        console.log('📊 Sample event statuses:', allEvents.slice(0, 3).map(e => ({id: e.id, status: e.event_status, public: e.is_public})));
      }

      let query = supabase
        .from('events')
        .select('*')
        .gte('event_end_time', new Date().toISOString())
        .neq('event_status', 'cancelled');

      // Apply community filter based on active tab
      if (communityFilter === "vibecode") {
        console.log('📍 Filtering for Vibe Code community:', VIBECODE_COMMUNITY_ID);
        query = query.eq('community_id', VIBECODE_COMMUNITY_ID);
      } else if (communityFilter === "all") {
        console.log('📍 Filtering for all communities:', [VIBECODE_COMMUNITY_ID, SUPERCONNECTOR_COMMUNITY_ID]);
        // Show all events from both communities
        query = query.in('community_id', [VIBECODE_COMMUNITY_ID, SUPERCONNECTOR_COMMUNITY_ID]);
      }

      console.log('🚀 Executing filtered events query...');
      const { data, error } = await query.order('event_start_time', { ascending: true });
      console.log('📊 Filtered query result - data count:', data?.length, 'error:', error);

      if (error) throw error;
      
      setEvents(data || []);
      console.log('✅ Events set successfully, count:', data?.length || 0);
      
      // Fetch user's RSVP status for each event if logged in
      if (user && publicUserId) {
        console.log('👤 Fetching user attendance for', data?.length, 'events');
        await fetchUserAttendance(data || []);
      }
    } catch (error) {
      console.error('❌ Error fetching events:', error);
      toast({
        title: "Error",
        description: "Failed to load events",
        variant: "destructive",
      });
    } finally {
      console.log('🏁 fetchEvents finished, setting loading to false');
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

      const attendanceMap: {[eventId: string]: string} = {};
      data?.forEach(attendance => {
        attendanceMap[attendance.event_id] = attendance.rsvp_status;
      });
      setUserAttendance(attendanceMap);
    } catch (error) {
      console.error('Error fetching user attendance:', error);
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
    return type === 'virtual' 
      ? 'bg-blue-100 text-blue-800 hover:bg-blue-200' 
      : 'bg-green-100 text-green-800 hover:bg-green-200';
  };

  const handleSignIn = () => {
    setShowLoginDialog(true);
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
          rsvp_status: newStatus,
        });

      if (error) throw error;

      setUserAttendance(prev => ({
        ...prev,
        [eventId]: newStatus
      }));

      toast({
        title: newStatus === 'yes' ? "RSVP Confirmed!" : "RSVP Cancelled",
        description: newStatus === 'yes' 
          ? "You're registered for this event" 
          : "Your registration has been cancelled",
      });

      // Refresh events to update attendee count
      fetchEvents(activeTab);
    } catch (error) {
      console.error('Error updating RSVP:', error);
      toast({
        title: "Error",
        description: "Failed to update RSVP status",
        variant: "destructive",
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

  const handleEditEvent = async (eventId: string, updates: any) => {
    if (!user || !publicUserId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to edit events",
        variant: "destructive",
      });
      return;
    }

    try {
      setCreateLoading(true);
      console.log('Attempting to update event:', eventId, 'with updates:', updates);
      console.log('Current public user ID:', publicUserId);

      const { error } = await supabase
        .from('events')
        .update(updates)
        .eq('id', eventId);

      if (error) {
        console.error('Database error updating event:', error);
        throw error;
      }

      console.log('Event updated successfully');
      toast({
        title: "Success",
        description: "Event updated successfully!",
      });

      setEditingEvent(null);
      fetchEvents(activeTab);
    } catch (error: any) {
      console.error('Error updating event:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to update event",
        variant: "destructive",
      });
    } finally {
      setCreateLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!user || !publicUserId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to delete events",
        variant: "destructive",
      });
      return;
    }

    if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
      return;
    }

    try {
      console.log('Attempting to delete event:', eventId);
      console.log('Current public user ID:', publicUserId);

      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) {
        console.error('Database error deleting event:', error);
        if (error.code === 'PGRST116') {
          toast({
            title: "Permission denied",
            description: "You don't have permission to delete this event",
            variant: "destructive",
          });
          return;
        }
        throw error;
      }

      console.log('Event deleted successfully');
      toast({
        title: "Success",
        description: "Event deleted successfully!",
      });

      fetchEvents(activeTab);
    } catch (error: any) {
      console.error('Error deleting event:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete event",
        variant: "destructive",
      });
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !publicUserId) {
      setShowLoginDialog(true);
      return;
    }

    if (!startDate || !endDate) {
      toast({
        title: "Error",
        description: "Please select start and end dates",
        variant: "destructive",
      });
      return;
    }

    try {
      setCreateLoading(true);

      // Check if user exists in users table
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single();

      if (userError || !userData) {
        toast({
          title: "Profile Required",
          description: "Please complete your profile first",
          variant: "destructive",
        });
        return;
      }

      // Check if user is a member of the community
      const { data: memberData, error: memberError } = await supabase
        .from('community_members')
        .select('id')
        .eq('user_id', userData.id)
        .eq('community_id', VIBECODE_COMMUNITY_ID)
        .single();

      if (memberError && memberError.code !== 'PGRST116') {
        console.error('Error checking community membership:', memberError);
        toast({
          title: "Error",
          description: "Error checking community membership",
          variant: "destructive",
        });
        return;
      }

      if (!memberData) {
        toast({
          title: "Community Membership Required",
          description: "You must be a member of the Vibe Code community to create events",
          variant: "destructive",
        });
        return;
      }

      // Create start and end datetime strings
      const startDateTime = new Date(startDate);
      const [startHour, startMinute] = startTime.split(':');
      startDateTime.setHours(parseInt(startHour), parseInt(startMinute));

      const endDateTime = new Date(endDate);
      const [endHour, endMinute] = endTime.split(':');
      endDateTime.setHours(parseInt(endHour), parseInt(endMinute));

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
        community_id: VIBECODE_COMMUNITY_ID,
        created_by: userData.id,
        event_status: 'published',
        current_attendees: 0,
        event_image_url: formData.event_image_url || null
      };

      const { error } = await supabase
        .from('events')
        .insert([eventData]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Event created successfully!",
      });

      setShowCreateDialog(false);
      resetForm();
      fetchEvents(activeTab);
    } catch (error: any) {
      console.error('Error creating event:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to create event",
        variant: "destructive",
      });
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading events...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <Calendar className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-4">Welcome to Events</h1>
          <p className="text-muted-foreground mb-6">
            Sign in to view and participate in upcoming events from the Vibe Code community.
          </p>
          <Button onClick={handleSignIn} className="w-full">
            <LogIn className="w-4 h-4 mr-2" />
            Sign In to Continue
          </Button>
        </div>
        <LoginDialog 
          open={showLoginDialog} 
          onOpenChange={setShowLoginDialog}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold">Community Events</h2>
            </div>
            <div className="flex items-center gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Event</DialogTitle>
                    <DialogDescription>
                      Fill in the details for your new community event.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateEvent} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Event Title</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="event_type">Event Type</Label>
                        <Select
                          value={formData.event_type}
                          onValueChange={(value) => setFormData({ ...formData, event_type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="in-person">In-Person</SelectItem>
                            <SelectItem value="virtual">Virtual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.event_location}
                        onChange={(e) => setFormData({ ...formData, event_location: e.target.value })}
                        placeholder={formData.event_type === 'virtual' ? 'Meeting link or platform' : 'Venue address'}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !startDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? format(startDate, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={startDate}
                              onSelect={setStartDate}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !endDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? format(endDate, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={endDate}
                              onSelect={setEndDate}
                              disabled={(date) => date < new Date() || (startDate && date < startDate)}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="start_time">Start Time</Label>
                        <Input
                          id="start_time"
                          type="time"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="end_time">End Time</Label>
                        <Input
                          id="end_time"
                          type="time"
                          value={endTime}
                          onChange={(e) => setEndTime(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="max_attendees">Max Attendees (Optional)</Label>
                      <Input
                        id="max_attendees"
                        type="number"
                        value={formData.max_attendees}
                        onChange={(e) => setFormData({ ...formData, max_attendees: e.target.value })}
                        placeholder="Leave empty for unlimited"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="registration_required"
                        checked={formData.registration_required}
                        onChange={(e) => setFormData({ ...formData, registration_required: e.target.checked })}
                        className="rounded border border-input"
                      />
                      <Label htmlFor="registration_required">Registration Required</Label>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="event_image">Cover Image</Label>
                      <Input
                        id="event_image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            // For now, we'll just store the file name. In a real app, you'd upload to storage
                            setFormData({ ...formData, event_image_url: file.name });
                          }
                        }}
                      />
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowCreateDialog(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" disabled={createLoading}>
                        {createLoading ? "Creating..." : "Create Event"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
              
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.user_metadata?.avatar_url} />
                <AvatarFallback>
                  <UserIcon className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Event Dialog */}
      {editingEvent && (
        <Dialog open={true} onOpenChange={() => setEditingEvent(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>
                Update the details for your event.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const updates = {
                title: formData.get('title') as string,
                description: formData.get('description') as string,
                event_location: formData.get('location') as string,
                event_type: formData.get('event_type') as string,
                max_attendees: formData.get('max_attendees') ? parseInt(formData.get('max_attendees') as string) : null,
              };
              handleEditEvent(editingEvent.id, updates);
            }} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit_title">Event Title</Label>
                <Input
                  id="edit_title"
                  name="title"
                  defaultValue={editingEvent.title}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit_description">Description</Label>
                <Textarea
                  id="edit_description"
                  name="description"
                  defaultValue={editingEvent.description}
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit_location">Location</Label>
                <Input
                  id="edit_location"
                  name="location"
                  defaultValue={editingEvent.event_location}
                />
              </div>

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
                <Input
                  id="edit_max_attendees"
                  name="max_attendees"
                  type="number"
                  defaultValue={editingEvent.max_attendees || ''}
                  placeholder="Leave empty for unlimited"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingEvent(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={createLoading}>
                  {createLoading ? "Updating..." : "Update Event"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Upcoming Events
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join the Vibe Code community for coding sessions, workshops, and innovative gatherings that bring creators together.
          </p>
        </div>

        {/* Event Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="vibecode">Vibe Code Residency</TabsTrigger>
            <TabsTrigger value="all">All Super Connector Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="vibecode">
            {events.length === 0 ? (
              <div className="text-center py-16">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No upcoming events</h3>
                <p className="text-muted-foreground">Check back soon for exciting new events!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => {
                  const { date, time } = formatEventTime(event.event_start_time, event.event_end_time);
                  const isOwner = publicUserId && publicUserId === event.created_by;
                  
                  return (
                    <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm overflow-hidden">
                      {event.event_image_url && (
                        <div className="aspect-video w-full overflow-hidden">
                          <img 
                            src={event.event_image_url} 
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                              {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                            </Badge>
                            {event.registration_required && (
                              <Badge variant="outline" className="text-xs">
                                RSVP Required
                              </Badge>
                            )}
                          </div>
                          
                          {isOwner && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-background border shadow-md">
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setEditingEvent(event);
                                  }}
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit Event
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteEvent(event.id);
                                  }}
                                  className="text-destructive focus:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete Event
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
                        
                        <div className="flex gap-2 mt-4">
                          <Button 
                            className="flex-1 group-hover:bg-primary/90 transition-colors"
                            onClick={() => handleRSVP(event.id)}
                            variant={userAttendance[event.id] === 'yes' ? 'secondary' : 'default'}
                          >
                            {userAttendance[event.id] === 'yes' ? 'RSVP\'d ✓' : 'RSVP'}
                            {userAttendance[event.id] !== 'yes' && <ExternalLink className="w-4 h-4 ml-2" />}
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="icon" className="shrink-0">
                                <CalendarPlus className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-background border shadow-md">
                              <DropdownMenuItem 
                                onClick={() => {
                                  const calendarEvent: CalendarEvent = {
                                    title: event.title,
                                    description: event.description || '',
                                    location: event.event_location || '',
                                    startTime: event.event_start_time,
                                    endTime: event.event_end_time,
                                  };
                                  window.open(generateGoogleCalendarUrl(calendarEvent), '_blank');
                                }}
                              >
                                <CalendarPlus className="h-4 w-4 mr-2" />
                                Add to Google Calendar
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  const calendarEvent: CalendarEvent = {
                                    title: event.title,
                                    description: event.description || '',
                                    location: event.event_location || '',
                                    startTime: event.event_start_time,
                                    endTime: event.event_end_time,
                                  };
                                  downloadICalFile(calendarEvent);
                                }}
                              >
                                <Calendar className="h-4 w-4 mr-2" />
                                Download iCal
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="all">
            {events.length === 0 ? (
              <div className="text-center py-16">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No upcoming events</h3>
                <p className="text-muted-foreground">Check back soon for exciting new events!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => {
                  const { date, time } = formatEventTime(event.event_start_time, event.event_end_time);
                  const isOwner = publicUserId && publicUserId === event.created_by;
                  
                  return (
                    <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm overflow-hidden">
                      {event.event_image_url && (
                        <div className="aspect-video w-full overflow-hidden">
                          <img 
                            src={event.event_image_url} 
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                              {event.event_type === 'virtual' ? 'Virtual' : 'In-Person'}
                            </Badge>
                            {event.registration_required && (
                              <Badge variant="outline" className="text-xs">
                                RSVP Required
                              </Badge>
                            )}
                          </div>
                          
                          {isOwner && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-background border shadow-md">
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setEditingEvent(event);
                                  }}
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit Event
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteEvent(event.id);
                                  }}
                                  className="text-destructive focus:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete Event
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
                        
                        <div className="flex gap-2 mt-4">
                          <Button 
                            className="flex-1 group-hover:bg-primary/90 transition-colors"
                            onClick={() => handleRSVP(event.id)}
                            variant={userAttendance[event.id] === 'yes' ? 'secondary' : 'default'}
                          >
                            {userAttendance[event.id] === 'yes' ? 'RSVP\'d ✓' : 'RSVP'}
                            {userAttendance[event.id] !== 'yes' && <ExternalLink className="w-4 h-4 ml-2" />}
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="icon" className="shrink-0">
                                <CalendarPlus className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-background border shadow-md">
                              <DropdownMenuItem 
                                onClick={() => {
                                  const calendarEvent: CalendarEvent = {
                                    title: event.title,
                                    description: event.description || '',
                                    location: event.event_location || '',
                                    startTime: event.event_start_time,
                                    endTime: event.event_end_time,
                                  };
                                  window.open(generateGoogleCalendarUrl(calendarEvent), '_blank');
                                }}
                              >
                                <CalendarPlus className="h-4 w-4 mr-2" />
                                Add to Google Calendar
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  const calendarEvent: CalendarEvent = {
                                    title: event.title,
                                    description: event.description || '',
                                    location: event.event_location || '',
                                    startTime: event.event_start_time,
                                    endTime: event.event_end_time,
                                  };
                                  downloadICalFile(calendarEvent);
                                }}
                              >
                                <Calendar className="h-4 w-4 mr-2" />
                                Download iCal
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Events;