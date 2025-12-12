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
  const { toast } = useToast();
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
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase.from("users").select("id").eq("auth_user_id", user.id).single();
      if (data) setUserId(data.id);
    }
  };

  const fetchEvents = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("community_id", COMMUNITY_ID)
      .order("event_start_time", { ascending: false });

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
            className="text-cyan-600 hover:text-cyan-700 underline inline-flex items-center gap-1"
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

    const { error } = await supabase.from("events").insert({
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
    const matchesTag = !filterTag || (event.tags && event.tags.includes(filterTag));
    const isEventPast = isPast(parseISO(event.event_end_time));
    const matchesStatus = filterStatus === "all" || (filterStatus === "past" && isEventPast) || (filterStatus === "upcoming" && !isEventPast);
    const matchesSearch = !searchQuery || event.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesStatus && matchesSearch;
  });

  const allTags = [...new Set(events.flatMap(e => e.tags || []))].sort();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-black/40" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/app")} className="text-black/60 hover:text-black border-2 border-black">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-black text-black uppercase">Events</h1>
          <p className="text-black/60 text-sm">{events.length} events in database</p>
        </div>
        {/* Create Event Dialog */}
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-cyan-400 hover:bg-cyan-500 text-black border-4 border-black font-black uppercase">
              <Plus className="w-4 h-4 mr-2" />
              New Event
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-black uppercase">Create New Event</DialogTitle>
              <DialogDescription className="text-black/60">
                Add an upcoming event to the calendar
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="font-bold">Event Title *</Label>
                <Input 
                  id="title" 
                  placeholder="e.g., Morning Yoga Session" 
                  value={newEvent.title} 
                  onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} 
                  className="bg-white border-2 border-black text-black placeholder:text-black/40" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-bold">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="What's this event about?" 
                  value={newEvent.description} 
                  onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} 
                  className="bg-white border-2 border-black text-black placeholder:text-black/40 min-h-[80px]" 
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="date" className="font-bold">Date *</Label>
                  <Input 
                    id="date" 
                    type="date" 
                    value={newEvent.date} 
                    onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startTime" className="font-bold">Start Time</Label>
                  <Input 
                    id="startTime" 
                    type="time" 
                    value={newEvent.startTime} 
                    onChange={e => setNewEvent({ ...newEvent, startTime: e.target.value })} 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime" className="font-bold">End Time</Label>
                  <Input 
                    id="endTime" 
                    type="time" 
                    value={newEvent.endTime} 
                    onChange={e => setNewEvent({ ...newEvent, endTime: e.target.value })} 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="location" className="font-bold">Location</Label>
                  <Input 
                    id="location" 
                    placeholder="e.g., Vibe House" 
                    value={newEvent.location} 
                    onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} 
                    className="bg-white border-2 border-black text-black placeholder:text-black/40" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostedBy" className="font-bold">Hosted By</Label>
                  <Input 
                    id="hostedBy" 
                    placeholder="e.g., Jack" 
                    value={newEvent.hostedBy} 
                    onChange={e => setNewEvent({ ...newEvent, hostedBy: e.target.value })} 
                    className="bg-white border-2 border-black text-black placeholder:text-black/40" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="font-bold">Tags (comma separated)</Label>
                <Input 
                  id="tags" 
                  placeholder="e.g., workshop, wellness, vibe-residency" 
                  value={newEvent.tags} 
                  onChange={e => setNewEvent({ ...newEvent, tags: e.target.value })} 
                  className="bg-white border-2 border-black text-black placeholder:text-black/40" 
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 border-2 border-black text-black hover:bg-black/5" 
                onClick={() => setCreateDialogOpen(false)} 
                disabled={creating}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black border-4 border-black font-black uppercase" 
                onClick={createEvent} 
                disabled={creating || !newEvent.title || !newEvent.date}
              >
                {creating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </>
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white border-2 border-black text-black placeholder:text-black/40"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 bg-white border-2 border-black p-1">
            {(["all", "upcoming", "past"] as const).map(status => (
              <Button 
                key={status} 
                variant="ghost" 
                size="sm" 
                onClick={() => setFilterStatus(status)} 
                className={`text-xs capitalize font-bold ${filterStatus === status ? "bg-black text-white" : "text-black"}`}
              >
                {status}
              </Button>
            ))}
          </div>
          
          {filterTag && (
            <Badge 
              className="bg-cyan-400 text-black border-2 border-black cursor-pointer hover:bg-cyan-500 font-bold" 
              onClick={() => setFilterTag(null)}
            >
              {filterTag} ✕
            </Badge>
          )}
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <Card className="bg-white border-4 border-black">
            <CardContent className="p-8 text-center">
              <Calendar className="w-12 h-12 mx-auto text-black/20 mb-4" />
              <h3 className="text-lg font-black text-black uppercase mb-2">No events found</h3>
              <p className="text-black/60 text-sm mb-4">
                {events.length === 0 ? "Create your first event to get started" : "Try adjusting your filters"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredEvents.map(event => (
            <Card 
              key={event.id} 
              className="bg-white border-4 border-black hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all cursor-pointer"
              onClick={() => setSelectedEvent(event)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 border-2 border-black bg-cyan-400 flex flex-col items-center justify-center">
                    <span className="text-xs font-black text-black">
                      {format(parseISO(event.event_start_time), "MMM")}
                    </span>
                    <span className="text-lg font-black text-black leading-none">
                      {format(parseISO(event.event_start_time), "d")}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-black text-black truncate">{event.title}</h3>
                      {isPast(parseISO(event.event_end_time)) && (
                        <Badge className="bg-black/10 text-black border-2 border-black font-bold text-xs uppercase">
                          Past
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-black/50">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(parseISO(event.event_start_time), "h:mm a")}
                      </span>
                      {event.event_location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {event.event_location}
                        </span>
                      )}
                      {event.hosted_by && (
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.hosted_by}
                        </span>
                      )}
                    </div>

                    {event.tags && event.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {event.tags.slice(0, 3).map(tag => (
                          <span
                            key={tag}
                            onClick={(e) => {
                              e.stopPropagation();
                              setFilterTag(tag);
                            }}
                            className="text-xs px-2 py-0.5 bg-black/10 text-black/70 cursor-pointer hover:bg-cyan-400 font-bold"
                          >
                            {tag}
                          </span>
                        ))}
                        {event.tags.length > 3 && (
                          <span className="text-xs text-black/40">+{event.tags.length - 3}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEvent && !isEditing} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-lg">
          {selectedEvent && (
            <>
              <DialogHeader>
                <DialogTitle className="font-black uppercase text-xl">{selectedEvent.title}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4 mt-4">
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1">
                    <Calendar className="w-4 h-4" />
                    {format(parseISO(selectedEvent.event_start_time), "EEEE, MMMM d, yyyy")}
                  </span>
                  <span className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1">
                    <Clock className="w-4 h-4" />
                    {format(parseISO(selectedEvent.event_start_time), "h:mm a")} - {format(parseISO(selectedEvent.event_end_time), "h:mm a")}
                  </span>
                </div>

                {selectedEvent.event_location && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-black/50" />
                    <span>{selectedEvent.event_location}</span>
                  </div>
                )}

                {selectedEvent.hosted_by && (
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-black/50" />
                    <span>Hosted by {selectedEvent.hosted_by}</span>
                  </div>
                )}

                {selectedEvent.description && (
                  <div className="p-4 bg-white border-2 border-black">
                    <p className="text-sm whitespace-pre-wrap">{renderTextWithLinks(selectedEvent.description)}</p>
                  </div>
                )}

                {selectedEvent.tags && selectedEvent.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selectedEvent.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-cyan-400 border-2 border-black font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 pt-4 border-t-2 border-black">
                  <Button
                    variant="outline"
                    className="flex-1 border-2 border-black text-black hover:bg-black/5 font-bold"
                    onClick={() => startEditing(selectedEvent)}
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="border-2 border-black text-red-600 hover:bg-red-50 font-bold"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-[#f5f5f0] border-4 border-black">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="font-black uppercase">Delete Event?</AlertDialogTitle>
                        <AlertDialogDescription className="text-black/60">
                          This action cannot be undone. This will permanently delete the event.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="border-2 border-black">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={deleteEvent}
                          className="bg-red-500 text-white border-4 border-black hover:bg-red-600 font-black"
                          disabled={deleting}
                        >
                          {deleting ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Event Dialog */}
      <Dialog open={isEditing} onOpenChange={() => setIsEditing(false)}>
        <DialogContent className="bg-[#f5f5f0] border-4 border-black text-black max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-black uppercase">Edit Event</DialogTitle>
          </DialogHeader>
          
          {editEvent && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="font-bold">Title *</Label>
                <Input
                  value={editEvent.title}
                  onChange={e => setEditEvent({ ...editEvent, title: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-bold">Description</Label>
                <Textarea
                  value={editEvent.description}
                  onChange={e => setEditEvent({ ...editEvent, description: e.target.value })}
                  className="bg-white border-2 border-black min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="font-bold">Date</Label>
                  <Input
                    type="date"
                    value={editEvent.date}
                    onChange={e => setEditEvent({ ...editEvent, date: e.target.value })}
                    className="bg-white border-2 border-black"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold">Start</Label>
                  <Input
                    type="time"
                    value={editEvent.startTime}
                    onChange={e => setEditEvent({ ...editEvent, startTime: e.target.value })}
                    className="bg-white border-2 border-black"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold">End</Label>
                  <Input
                    type="time"
                    value={editEvent.endTime}
                    onChange={e => setEditEvent({ ...editEvent, endTime: e.target.value })}
                    className="bg-white border-2 border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="font-bold">Location</Label>
                  <Input
                    value={editEvent.location}
                    onChange={e => setEditEvent({ ...editEvent, location: e.target.value })}
                    className="bg-white border-2 border-black"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold">Hosted By</Label>
                  <Input
                    value={editEvent.hostedBy}
                    onChange={e => setEditEvent({ ...editEvent, hostedBy: e.target.value })}
                    className="bg-white border-2 border-black"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-bold">Tags</Label>
                <Input
                  value={editEvent.tags}
                  onChange={e => setEditEvent({ ...editEvent, tags: e.target.value })}
                  className="bg-white border-2 border-black"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-2 border-black"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black border-4 border-black font-black uppercase"
                  onClick={saveEventChanges}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}