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
import { 
  Calendar, Clock, MapPin, Users, Plus, Upload, ChevronLeft, 
  Loader2, CheckCircle, AlertCircle, Zap, Filter
} from "lucide-react";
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
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const [creating, setCreating] = useState(false);
  const [importProgress, setImportProgress] = useState({ current: 0, total: 0 });
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all");
  const [userId, setUserId] = useState<string | null>(null);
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
    isPublic: true,
  });

  useEffect(() => {
    fetchEvents();
    fetchUserId();
  }, []);

  const fetchUserId = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();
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
        variant: "destructive",
      });
    } else {
      setEvents(data || []);
    }
    setLoading(false);
  };

  const importPatagoniaEvents = async () => {
    if (!userId) {
      toast({
        title: "Error",
        description: "User not found. Please log in again.",
        variant: "destructive",
      });
      return;
    }

    setImporting(true);
    setImportProgress({ current: 0, total: patagoniaEvents.length });

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < patagoniaEvents.length; i++) {
      const event = patagoniaEvents[i];
      
      const { error } = await supabase.from("events").insert({
        community_id: COMMUNITY_ID,
        created_by: userId,
        title: event.title,
        description: event.description,
        event_start_time: event.event_start_time,
        event_end_time: event.event_end_time,
        event_location: event.event_location,
        event_type: event.event_type,
        event_status: "completed",
        hosted_by: event.hosted_by || null,
        tags: event.tags,
        is_public: true,
        metadata: {
          ...event.metadata,
          is_vibe_residency: event.is_vibe_residency,
          imported_from: "patagonia-events",
          imported_at: new Date().toISOString(),
        },
      });

      if (error) {
        console.error(`Error importing event: ${event.title}`, error);
        errorCount++;
      } else {
        successCount++;
      }

      setImportProgress({ current: i + 1, total: patagoniaEvents.length });
    }

    setImporting(false);
    setImportDialogOpen(false);
    
    toast({
      title: "Import Complete",
      description: `Successfully imported ${successCount} events. ${errorCount > 0 ? `${errorCount} errors.` : ""}`,
    });

    fetchEvents();
  };

  const createEvent = async () => {
    if (!userId) {
      toast({
        title: "Error",
        description: "Please log in to create events.",
        variant: "destructive",
      });
      return;
    }

    if (!newEvent.title || !newEvent.date) {
      toast({
        title: "Missing fields",
        description: "Please fill in the title and date.",
        variant: "destructive",
      });
      return;
    }

    setCreating(true);

    const startDateTime = `${newEvent.date}T${newEvent.startTime}:00`;
    const endDateTime = `${newEvent.date}T${newEvent.endTime}:00`;
    const tags = newEvent.tags
      .split(",")
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);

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
      is_public: newEvent.isPublic,
    });

    setCreating(false);

    if (error) {
      toast({
        title: "Error creating event",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Event created",
        description: `"${newEvent.title}" has been added.`,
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
        isPublic: true,
      });
      fetchEvents();
    }
  };

  const stats = getEventStats();
  
  const filteredEvents = events.filter(event => {
    const matchesTag = !filterTag || (event.tags && event.tags.includes(filterTag));
    const isEventPast = isPast(parseISO(event.event_end_time));
    const matchesStatus = 
      filterStatus === "all" || 
      (filterStatus === "past" && isEventPast) ||
      (filterStatus === "upcoming" && !isEventPast);
    return matchesTag && matchesStatus;
  });

  const allTags = [...new Set(events.flatMap(e => e.tags || []))].sort();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-white/40" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/app")}
          className="text-white/60 hover:text-white"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Events</h1>
          <p className="text-white/60 text-sm">{events.length} events in database</p>
        </div>
        <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              <Upload className="w-4 h-4 mr-2" />
              Import Historical
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-black/95 border-white/10 text-white max-w-lg">
            <DialogHeader>
              <DialogTitle>Import Patagonia Events</DialogTitle>
              <DialogDescription className="text-white/60">
                Import all historical events from Edge City Patagonia (Oct-Nov 2024)
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-cyan-400">{stats.total}</div>
                    <div className="text-sm text-white/60">Total Events</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400">{stats.vibeResidencyEvents}</div>
                    <div className="text-sm text-white/60">Vibe Residency</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">Event Tags</h4>
                <div className="flex flex-wrap gap-1">
                  {stats.uniqueTags.slice(0, 15).map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs bg-white/10">
                      {tag}
                    </Badge>
                  ))}
                  {stats.uniqueTags.length > 15 && (
                    <Badge variant="secondary" className="text-xs bg-white/10">
                      +{stats.uniqueTags.length - 15} more
                    </Badge>
                  )}
                </div>
              </div>

              {importing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Importing...</span>
                    <span>{importProgress.current} / {importProgress.total}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-cyan-500 transition-all duration-300"
                      style={{ width: `${(importProgress.current / importProgress.total) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-white/20"
                onClick={() => setImportDialogOpen(false)}
                disabled={importing}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-cyan-600 hover:bg-cyan-700"
                onClick={importPatagoniaEvents}
                disabled={importing}
              >
                {importing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Importing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Import All Events
                  </>
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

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
                <Input
                  id="title"
                  placeholder="e.g., Morning Yoga Session"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="What's this event about?"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40 min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={newEvent.startTime}
                    onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={newEvent.endTime}
                    onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Vibe House"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostedBy">Hosted By</Label>
                  <Input
                    id="hostedBy"
                    placeholder="e.g., Jack"
                    value={newEvent.hostedBy}
                    onChange={(e) => setNewEvent({ ...newEvent, hostedBy: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  placeholder="e.g., workshop, wellness, vibe-residency"
                  value={newEvent.tags}
                  onChange={(e) => setNewEvent({ ...newEvent, tags: e.target.value })}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-white/20"
                onClick={() => setCreateDialogOpen(false)}
                disabled={creating}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-cyan-600 hover:bg-cyan-700"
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

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="flex gap-1 bg-white/5 rounded-lg p-1">
          {(["all", "upcoming", "past"] as const).map(status => (
            <Button
              key={status}
              variant="ghost"
              size="sm"
              onClick={() => setFilterStatus(status)}
              className={`text-xs capitalize ${filterStatus === status ? "bg-white/10 text-white" : "text-white/60"}`}
            >
              {status}
            </Button>
          ))}
        </div>
        
        {filterTag && (
          <Badge 
            variant="secondary" 
            className="bg-cyan-500/20 text-cyan-300 cursor-pointer hover:bg-cyan-500/30"
            onClick={() => setFilterTag(null)}
          >
            {filterTag} ✕
          </Badge>
        )}
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-8 text-center">
              <Calendar className="w-12 h-12 mx-auto text-white/20 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No events found</h3>
              <p className="text-white/60 text-sm mb-4">
                {events.length === 0 
                  ? "Import historical events to get started"
                  : "Try adjusting your filters"}
              </p>
              {events.length === 0 && (
                <Button
                  variant="outline"
                  className="border-white/20"
                  onClick={() => setImportDialogOpen(true)}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Import Patagonia Events
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredEvents.map(event => (
            <Card key={event.id} className="bg-white/5 border-white/10 hover:bg-white/[0.07] transition-colors">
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
                        {event.metadata?.is_vibe_residency && (
                          <Zap className="w-4 h-4 inline-block mr-1 text-yellow-400" />
                        )}
                        {event.title}
                      </h3>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs flex-shrink-0 ${
                          isPast(parseISO(event.event_end_time))
                            ? "bg-white/10 text-white/60"
                            : "bg-green-500/20 text-green-300"
                        }`}
                      >
                        {isPast(parseISO(event.event_end_time)) ? "Past" : "Upcoming"}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-white/60">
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
                        {event.tags.slice(0, 4).map(tag => (
                          <Badge 
                            key={tag} 
                            variant="secondary" 
                            className="text-xs bg-white/5 text-white/60 cursor-pointer hover:bg-white/10"
                            onClick={() => setFilterTag(tag)}
                          >
                            {tag}
                          </Badge>
                        ))}
                        {event.tags.length > 4 && (
                          <Badge variant="secondary" className="text-xs bg-white/5 text-white/60">
                            +{event.tags.length - 4}
                          </Badge>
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

      {/* Stats Footer */}
      {events.length > 0 && (
        <div className="text-center text-sm text-white/40">
          Showing {filteredEvents.length} of {events.length} events
        </div>
      )}
    </div>
  );
}
