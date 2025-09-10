import { AppShell } from "@/components/shell";
import { EventCard } from "@/components/cards/EventCard";
import { CreateEventDialog } from "@/components/forms/CreateEventDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Plus, Filter } from "lucide-react";

// Mock data
const events = [
  {
    id: "1",
    title: "Family Game Night",
    description: "Join us for board games and pizza! Bring your favorite games and snacks.",
    start_at: new Date("2024-01-20T18:00:00"),
    end_at: new Date("2024-01-20T22:00:00"),
    all_day: false,
    location: "123 Main St, Family Home",
    visibility: "family" as const,
    invitees_count: 8,
  },
  {
    id: "2",
    title: "Grandma's Birthday",
    description: "Celebrating Grandma's 80th birthday with the whole family. Please RSVP by January 20th.",
    start_at: new Date("2024-01-25T12:00:00"),
    all_day: true,
    location: "Community Center, 456 Oak Ave",
    visibility: "family" as const,
    invitees_count: 15,
  },
  {
    id: "3",
    title: "Kids' Soccer Game",
    description: "Supporting the kids at their weekly soccer match.",
    start_at: new Date("2024-01-22T10:00:00"),
    end_at: new Date("2024-01-22T12:00:00"),
    all_day: false,
    location: "Sports Complex, Field 3",
    visibility: "subgroup" as const,
    invitees_count: 6,
  },
  {
    id: "4",
    title: "Family Reunion Planning Meeting",
    description: "Planning committee meeting to organize the annual family reunion.",
    start_at: new Date("2024-01-28T14:00:00"),
    end_at: new Date("2024-01-28T16:00:00"),
    all_day: false,
    location: "Online - Zoom",
    visibility: "family" as const,
    invitees_count: 5,
  },
  {
    id: "5",
    title: "Holiday Dinner",
    description: "Traditional holiday dinner with all the family favorites.",
    start_at: new Date("2024-02-14T17:00:00"),
    end_at: new Date("2024-02-14T21:00:00"),
    all_day: false,
    location: "Family Home",
    visibility: "family" as const,
    invitees_count: 12,
  },
  {
    id: "6",
    title: "Beach Day",
    description: "Fun day at the beach with the whole family. Bring sunscreen and snacks!",
    start_at: new Date("2024-02-10T09:00:00"),
    all_day: true,
    location: "Sunset Beach",
    visibility: "family" as const,
    invitees_count: 10,
  },
];

export default function EventsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Events</h1>
            <p className="text-muted-foreground">
              Stay connected with upcoming family events and activities.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <CreateEventDialog>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </CreateEventDialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Calendar View
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Calendar view coming soon!</p>
              <p className="text-sm">For now, browse events in the grid above.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
