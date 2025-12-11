import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, Clock, MapPin, Users, Plus, ChevronLeft, Loader2, Zap, Search, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format, parseISO, isPast } from "date-fns";
import { patagoniaEvents, getEventStats, type PatagoniaEvent } from "@/data/patagonia-events";
import { useNavigate } from "react-router-dom";
const COMMUNITY_ID = "4202857f-13fd-4407-8906-3f8ffe63e510";
interface DatabaseEvent {
  id: string;
  title: string;
  description: string | null;
  event_start_time: string;
  event_end_time: string;
  event_location: string | null;
  event_type: string | null;
  event_status: string | null;
  hosted_by: string | null;
  tags: string[] | null;
  current_attendees: number | null;
  max_attendees: number | null;
  metadata: any;
  is_public: boolean | null;
  created_at: string;
}
export function EventsManager() {
  const [events, setEvents] = useState<DatabaseEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all");
  const [userId, setUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<DatabaseEvent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editEvent, setEditEvent] = useState<{
    title: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    location: string;
    hostedBy: string;
    tags: string;
    isPublic: boolean;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const {
    toast
  } = useToast();
  const navigate = useNavigate();

  // Form state for new event
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "09:00",
    endTime: "10:00",
    location: "",
    hostedBy: "",
    tags: "",
    isPublic: true
  });
  useEffect(() => {
    fetchEvents();
    fetchUserId();
  }, []);
  const fetchUserId = async () => {
    const {
      data: {
        user
      }
    } = await supabase.auth.getUser();
    if (user) {
      const {
        data
      } = await supabase.from("users").select("id").eq("auth_user_id", user.id).single();
      if (data) setUserId(data.id);
    }
  };
  const fetchEvents = async () => {
    setLoading(true);
    const {
      data,
      error
    } = await supabase.from("events").select("*").eq("community_id", COMMUNITY_ID).order("event_start_time", {
      ascending: false
    });
    if (error) {
      toast({
        title: "Error loading events",
        description: error.message,
        variant: "destructive"
      });
    } else {
      setEvents(data || []);
    }
    setLoading(false);
  };
  // Helper to make URLs clickable
  const renderTextWithLinks = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline inline-flex items-center gap-1"
          >
            {part.length > 50 ? part.substring(0, 50) + "..." : part}
            <ExternalLink className="w-3 h-3" />
          </a>
        );
      }
      return part;
    });
  };
  const createEvent = async () => {
    if (!userId) {
      toast({
        title: "Error",
        description: "Please log in to create events.",
        variant: "destructive"
      });
      return;
    }
    if (!newEvent.title || !newEvent.date) {
      toast({
        title: "Missing fields",
        description: "Please fill in the title and date.",
        variant: "destructive"
      });
      return;
    }
    setCreating(true);
    const startDateTime = `${newEvent.date}T${newEvent.startTime}:00`;
    const endDateTime = `${newEvent.date}T${newEvent.endTime}:00`;
    const tags = newEvent.tags.split(",").map(t => t.trim().toLowerCase()).filter(t => t.length > 0);
    const {
      error
    } = await supabase.from("events").insert({
      community_id: COMMUNITY_ID,
      created_by: userId,
      title: newEvent.title,
      description: newEvent.description || null,
      event_start_time: startDateTime,
      event_end_time: endDateTime,
      event_location: newEvent.location || null,
      event_type: "in-person",
      event_status: "published",
      hosted_by: newEvent.hostedBy || null,
      tags: tags.length > 0 ? tags : null,
      is_public: newEvent.isPublic
    });
    setCreating(false);
    if (error) {
      toast({
        title: "Error creating event",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Event created",
        description: `"${newEvent.title}" has been added.`
      });
      setCreateDialogOpen(false);
      setNewEvent({
        title: "",
        description: "",
        date: "",
        startTime: "09:00",
        endTime: "10:00",
        location: "",
        hostedBy: "",
        tags: "",
        isPublic: true
      });
      fetchEvents();
    }
  };

  const startEditing = (event: DatabaseEvent) => {
    const startDate = parseISO(event.event_start_time);
    const endDate = parseISO(event.event_end_time);
    setEditEvent({
      title: event.title,
      description: event.description || "",
      date: format(startDate, "yyyy-MM-dd"),
      startTime: format(startDate, "HH:mm"),
      endTime: format(endDate, "HH:mm"),
      location: event.event_location || "",
      hostedBy: event.hosted_by || "",
      tags: event.tags?.join(", ") || "",
      isPublic: event.is_public ?? true
    });
    setIsEditing(true);
  };

  const saveEventChanges = async () => {
    if (!selectedEvent || !editEvent) return;
    
    setSaving(true);
    const startDateTime = `${editEvent.date}T${editEvent.startTime}:00`;
    const endDateTime = `${editEvent.date}T${editEvent.endTime}:00`;
    const tags = editEvent.tags.split(",").map(t => t.trim().toLowerCase()).filter(t => t.length > 0);

    const { error } = await supabase
      .from("events")
      .update({
        title: editEvent.title,
        description: editEvent.description || null,
        event_start_time: startDateTime,
        event_end_time: endDateTime,
        event_location: editEvent.location || null,
        hosted_by: editEvent.hostedBy || null,
        tags: tags.length > 0 ? tags : null,
        is_public: editEvent.isPublic
      })
      .eq("id", selectedEvent.id);

    setSaving(false);
    if (error) {
      toast({
        title: "Error updating event",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({ title: "Event updated" });
      setIsEditing(false);
      setSelectedEvent(null);
      fetchEvents();
    }
  };

  const deleteEvent = async () => {
    if (!selectedEvent) return;
    
    setDeleting(true);
    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", selectedEvent.id);

    setDeleting(false);
    if (error) {
      toast({
        title: "Error deleting event",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({ title: "Event deleted" });
      setSelectedEvent(null);
      fetchEvents();
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesTag = !filterTag || event.tags && event.tags.includes(filterTag);
    const isEventPast = isPast(parseISO(event.event_end_time));
    const matchesStatus = filterStatus === "all" || filterStatus === "past" && isEventPast || filterStatus === "upcoming" && !isEventPast;
    const matchesSearch = !searchQuery || event.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesStatus && matchesSearch;
  });
  const allTags = [...new Set(events.flatMap(e => e.tags || []))].sort();
  if (loading) {
    return <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-white/40" />
      </div>;
  }
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/app")} className="text-white/60 hover:text-white">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Events</h1>
          <p className="text-white/60 text-sm">{events.length} events in database</p>
        </div>
        {/* Create Event Dialog */}
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              New Event
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-black/95 border-white/10 text-white max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription className="text-white/60">
                Add an upcoming event to the calendar
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input id="title" placeholder="e.g., Morning Yoga Session" value={newEvent.title} onChange={e => setNewEvent({
                ...newEvent,
                title: e.target.value
              })} className="bg-white/5 border-white/10 text-white placeholder:text-white/40" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="What's this event about?" value={newEvent.description} onChange={e => setNewEvent({
                ...newEvent,
                description: e.target.value
              })} className="bg-white/5 border-white/10 text-white placeholder:text-white/40 min-h-[80px]" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input id="date" type="date" value={newEvent.date} onChange={e => setNewEvent({
                  ...newEvent,
                  date: e.target.value
                })} className="bg-white/5 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input id="startTime" type="time" value={newEvent.startTime} onChange={e => setNewEvent({
                  ...newEvent,
                  startTime: e.target.value
                })} className="bg-white/5 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Input id="endTime" type="time" value={newEvent.endTime} onChange={e => setNewEvent({
                  ...newEvent,
                  endTime: e.target.value
                })} className="bg-white/5 border-white/10 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Vibe House" value={newEvent.location} onChange={e => setNewEvent({
                  ...newEvent,
                  location: e.target.value
                })} className="bg-white/5 border-white/10 text-white placeholder:text-white/40" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostedBy">Hosted By</Label>
                  <Input id="hostedBy" placeholder="e.g., Jack" value={newEvent.hostedBy} onChange={e => setNewEvent({
                  ...newEvent,
                  hostedBy: e.target.value
                })} className="bg-white/5 border-white/10 text-white placeholder:text-white/40" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input id="tags" placeholder="e.g., workshop, wellness, vibe-residency" value={newEvent.tags} onChange={e => setNewEvent({
                ...newEvent,
                tags: e.target.value
              })} className="bg-white/5 border-white/10 text-white placeholder:text-white/40" />
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 border-white/20" onClick={() => setCreateDialogOpen(false)} disabled={creating}>
                Cancel
              </Button>
              <Button className="flex-1 bg-cyan-600 hover:bg-cyan-700" onClick={createEvent} disabled={creating || !newEvent.title || !newEvent.date}>
                {creating ? <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </> : <>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </>}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/40"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 bg-white/5 rounded-lg p-1">
            {(["all", "upcoming", "past"] as const).map(status => <Button key={status} variant="ghost" size="sm" onClick={() => setFilterStatus(status)} className={`text-xs capitalize ${filterStatus === status ? "bg-white/10 text-white" : "text-white/60"}`}>
                {status}
              </Button>)}
          </div>
          
          {filterTag && <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-300 cursor-pointer hover:bg-cyan-500/30" onClick={() => setFilterTag(null)}>
              {filterTag} ✕
            </Badge>}
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? <Card className="bg-white/5 border-white/10">
            <CardContent className="p-8 text-center">
              <Calendar className="w-12 h-12 mx-auto text-white/20 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No events found</h3>
              <p className="text-white/60 text-sm mb-4">
                {events.length === 0 ? "Create your first event to get started" : "Try adjusting your filters"}
              </p>
            </CardContent>
          </Card> : filteredEvents.map(event => <Card 
            key={event.id} 
            className="bg-white/5 border-white/10 hover:bg-white/[0.07] transition-colors cursor-pointer"
            onClick={() => setSelectedEvent(event)}
          >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex flex-col items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {format(parseISO(event.event_start_time), "MMM")}
                    </span>
                    <span className="text-lg font-bold text-white leading-none">
                      {format(parseISO(event.event_start_time), "d")}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-white truncate">
                        {event.metadata?.is_vibe_residency && <Zap className="w-4 h-4 inline-block mr-1 text-yellow-400" />}
                        {event.title}
                      </h3>
                      <Badge variant="secondary" className={`text-xs flex-shrink-0 ${isPast(parseISO(event.event_end_time)) ? "bg-white/10 text-white/60" : "bg-green-500/20 text-green-300"}`}>
                        {isPast(parseISO(event.event_end_time)) ? "Past" : "Upcoming"}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-white/60">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(parseISO(event.event_start_time), "h:mm a")}
                      </span>
                      {event.event_location && <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {event.event_location}
                        </span>}
                      {event.hosted_by && <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.hosted_by}
                        </span>}
                    </div>
                    
                    {event.tags && event.tags.length > 0 && <div className="flex flex-wrap gap-1 mt-2">
                        {event.tags.slice(0, 4).map(tag => <Badge 
                          key={tag} 
                          variant="secondary" 
                          className="text-xs bg-white/5 text-white/60 cursor-pointer hover:bg-white/10" 
                          onClick={(e) => { e.stopPropagation(); setFilterTag(tag); }}
                        >
                            {tag}
                          </Badge>)}
                        {event.tags.length > 4 && <Badge variant="secondary" className="text-xs bg-white/5 text-white/60">
                            +{event.tags.length - 4}
                          </Badge>}
                      </div>}
                  </div>
                </div>
              </CardContent>
            </Card>)}
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={(open) => { 
        if (!open) { 
          setSelectedEvent(null); 
          setIsEditing(false); 
          setEditEvent(null); 
        } 
      }}>
        <DialogContent className="bg-black/95 border-white/10 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedEvent && !isEditing && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl pr-8">
                  {selectedEvent.metadata?.is_vibe_residency && <Zap className="w-5 h-5 inline-block mr-2 text-yellow-400" />}
                  {selectedEvent.title}
                </DialogTitle>
                <DialogDescription className="sr-only">Event details</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3 text-white/80">
                  <Calendar className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="font-medium">{format(parseISO(selectedEvent.event_start_time), "EEEE, MMMM d, yyyy")}</div>
                    <div className="text-sm text-white/60">
                      {format(parseISO(selectedEvent.event_start_time), "h:mm a")} - {format(parseISO(selectedEvent.event_end_time), "h:mm a")}
                    </div>
                  </div>
                </div>

                {selectedEvent.event_location && (
                  <div className="flex items-center gap-3 text-white/80">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    <span>{selectedEvent.event_location}</span>
                  </div>
                )}

                {selectedEvent.hosted_by && (
                  <div className="flex items-center gap-3 text-white/80">
                    <Users className="w-5 h-5 text-cyan-400" />
                    <span>Hosted by {selectedEvent.hosted_by}</span>
                  </div>
                )}

                {selectedEvent.description && (
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-white/60 mb-2">Description</h4>
                    <p className="text-white/80 whitespace-pre-wrap">
                      {renderTextWithLinks(selectedEvent.description)}
                    </p>
                  </div>
                )}

                {selectedEvent.tags && selectedEvent.tags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-white/60 mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvent.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-white/10 text-white/80">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Badge className={isPast(parseISO(selectedEvent.event_end_time)) ? "bg-white/10 text-white/60" : "bg-green-500/20 text-green-300"}>
                    {isPast(parseISO(selectedEvent.event_end_time)) ? "Past Event" : "Upcoming"}
                  </Badge>
                  {selectedEvent.is_public && (
                    <Badge variant="outline" className="border-white/20 text-white/60">Public</Badge>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-white/20"
                  onClick={() => startEditing(selectedEvent)}
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-black/95 border-white/10">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-white">Delete Event</AlertDialogTitle>
                      <AlertDialogDescription className="text-white/60">
                        Are you sure you want to delete "{selectedEvent.title}"? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-white/20 text-white hover:bg-white/10">Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={deleteEvent}
                        className="bg-red-600 hover:bg-red-700 text-white"
                        disabled={deleting}
                      >
                        {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </>
          )}

          {selectedEvent && isEditing && editEvent && (
            <>
              <DialogHeader>
                <DialogTitle>Edit Event</DialogTitle>
                <DialogDescription className="text-white/60">Update event details</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Event Title *</Label>
                  <Input 
                    id="edit-title" 
                    value={editEvent.title} 
                    onChange={e => setEditEvent({ ...editEvent, title: e.target.value })} 
                    className="bg-white/5 border-white/10 text-white" 
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea 
                    id="edit-description" 
                    value={editEvent.description} 
                    onChange={e => setEditEvent({ ...editEvent, description: e.target.value })} 
                    className="bg-white/5 border-white/10 text-white min-h-[80px]" 
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="edit-date">Date *</Label>
                    <Input 
                      id="edit-date" 
                      type="date" 
                      value={editEvent.date} 
                      onChange={e => setEditEvent({ ...editEvent, date: e.target.value })} 
                      className="bg-white/5 border-white/10 text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-startTime">Start</Label>
                    <Input 
                      id="edit-startTime" 
                      type="time" 
                      value={editEvent.startTime} 
                      onChange={e => setEditEvent({ ...editEvent, startTime: e.target.value })} 
                      className="bg-white/5 border-white/10 text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-endTime">End</Label>
                    <Input 
                      id="edit-endTime" 
                      type="time" 
                      value={editEvent.endTime} 
                      onChange={e => setEditEvent({ ...editEvent, endTime: e.target.value })} 
                      className="bg-white/5 border-white/10 text-white" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="edit-location">Location</Label>
                    <Input 
                      id="edit-location" 
                      value={editEvent.location} 
                      onChange={e => setEditEvent({ ...editEvent, location: e.target.value })} 
                      className="bg-white/5 border-white/10 text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-hostedBy">Hosted By</Label>
                    <Input 
                      id="edit-hostedBy" 
                      value={editEvent.hostedBy} 
                      onChange={e => setEditEvent({ ...editEvent, hostedBy: e.target.value })} 
                      className="bg-white/5 border-white/10 text-white" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-tags">Tags (comma separated)</Label>
                  <Input 
                    id="edit-tags" 
                    value={editEvent.tags} 
                    onChange={e => setEditEvent({ ...editEvent, tags: e.target.value })} 
                    className="bg-white/5 border-white/10 text-white" 
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-white/20" 
                  onClick={() => { setIsEditing(false); setEditEvent(null); }}
                  disabled={saving}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-cyan-600 hover:bg-cyan-700" 
                  onClick={saveEventChanges}
                  disabled={saving || !editEvent.title || !editEvent.date}
                >
                  {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  Save Changes
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Stats Footer */}
      {events.length > 0 && <div className="text-center text-sm text-white/40">
          Showing {filteredEvents.length} of {events.length} events
        </div>}
    </div>;
}