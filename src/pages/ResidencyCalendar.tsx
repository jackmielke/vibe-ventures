import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, MapPin, Users, Clock, Plus } from "lucide-react";
import { format, isSameDay, addDays, startOfWeek, endOfWeek } from "date-fns";
import { cn } from "@/lib/utils";

// Sample events data for the residency
const sampleEvents = [
  {
    id: 1,
    title: "Welcome Breakfast",
    date: new Date(2024, 2, 15, 9, 0),
    duration: "2 hours",
    location: "Main House Kitchen",
    attendees: 12,
    type: "meal",
    description: "Kick off the residency with a communal breakfast and introductions."
  },
  {
    id: 2,
    title: "Code & Coffee Session",
    date: new Date(2024, 2, 15, 14, 0),
    duration: "3 hours",
    location: "Co-working Space",
    attendees: 8,
    type: "work",
    description: "Collaborative coding session with coffee and peer support."
  },
  {
    id: 3,
    title: "Sunset Yoga",
    date: new Date(2024, 2, 16, 18, 30),
    duration: "1 hour",
    location: "Garden Terrace",
    attendees: 15,
    type: "wellness",
    description: "Unwind with yoga as the sun sets over the city."
  },
  {
    id: 4,
    title: "Demo Day Prep",
    date: new Date(2024, 2, 18, 10, 0),
    duration: "4 hours",
    location: "Main Hall",
    attendees: 20,
    type: "work",
    description: "Prepare your project presentations for demo day."
  },
  {
    id: 5,
    title: "Community Dinner",
    date: new Date(2024, 2, 20, 19, 0),
    duration: "2 hours",
    location: "Dining Hall",
    attendees: 25,
    type: "meal",
    description: "Weekly community dinner with local cuisine."
  }
];

const eventTypeColors = {
  work: "bg-blue-500/10 text-blue-700 border-blue-200",
  meal: "bg-orange-500/10 text-orange-700 border-orange-200",
  wellness: "bg-green-500/10 text-green-700 border-green-200",
  social: "bg-purple-500/10 text-purple-700 border-purple-200"
};

const ResidencyCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<"month" | "week" | "day">("month");

  const selectedDateEvents = sampleEvents.filter(event => 
    isSameDay(event.date, selectedDate)
  );

  const upcomingEvents = sampleEvents
    .filter(event => event.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3);

  const getEventsForDate = (date: Date) => {
    return sampleEvents.filter(event => isSameDay(event.date, date));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary to-primary/60 bg-clip-text text-transparent">
            Residency Calendar
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay connected with your cohort through shared experiences, collaborative sessions, and community events.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center">
          <div className="flex gap-2 p-1 bg-muted rounded-lg">
            {(["month", "week", "day"] as const).map((viewType) => (
              <Button
                key={viewType}
                variant={view === viewType ? "default" : "ghost"}
                size="sm"
                onClick={() => setView(viewType)}
                className="capitalize"
              >
                {viewType}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="w-full"
                components={{
                  Day: ({ date, ...props }) => {
                    const events = getEventsForDate(date);
                    const hasEvents = events.length > 0;
                    
                    return (
                      <div className="relative">
                        <button
                          {...props}
                          className={cn(
                            "h-12 w-full rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                            isSameDay(date, selectedDate) && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                            hasEvents && !isSameDay(date, selectedDate) && "bg-accent/50"
                          )}
                        >
                          {format(date, "d")}
                        </button>
                        {hasEvents && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1">
                            {events.slice(0, 3).map((event, i) => (
                              <div
                                key={i}
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full",
                                  event.type === "work" && "bg-blue-500",
                                  event.type === "meal" && "bg-orange-500",
                                  event.type === "wellness" && "bg-green-500",
                                  event.type === "social" && "bg-purple-500"
                                )}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                }}
              />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Add Event Button */}
            <Button className="w-full" size="lg">
              <Plus className="w-4 h-4 mr-2" />
              Add Event
            </Button>

            {/* Selected Date Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  {format(selectedDate, "EEEE, MMMM d")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedDateEvents.length > 0 ? (
                  selectedDateEvents.map((event) => (
                    <div key={event.id} className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-semibold">{event.title}</h4>
                        <Badge variant="outline" className={eventTypeColors[event.type as keyof typeof eventTypeColors]}>
                          {event.type}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          {format(event.date, "h:mm a")} • {event.duration}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-3 h-3" />
                          {event.attendees} attending
                        </div>
                      </div>
                      <p className="text-sm">{event.description}</p>
                      {selectedDateEvents.indexOf(event) < selectedDateEvents.length - 1 && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No events scheduled for this day
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      <Badge variant="outline" className={eventTypeColors[event.type as keyof typeof eventTypeColors]}>
                        {event.type}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {format(event.date, "MMM d, h:mm a")}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {event.attendees}
                      </span>
                    </div>
                    {upcomingEvents.indexOf(event) < upcomingEvents.length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResidencyCalendar;