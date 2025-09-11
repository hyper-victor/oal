'use client';

import { AppShell } from "@/components/shell";
import { EventCard } from "@/components/cards/EventCard";
import { CreateEventDialog } from "@/components/forms/CreateEventDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Plus, Filter } from "lucide-react";
import { useSupabaseData } from "@/hooks/use-supabase-data";

export default function EventsPage() {
  const { appState, loading } = useSupabaseData();

  if (loading || !appState) {
    return <div>Loading...</div>;
  }

  if (!appState.currentUser) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Family Events</h1>
          <p className="text-muted-foreground mb-6">
            Please create your family profile first.
          </p>
          <Button>Get Started</Button>
        </div>
      </AppShell>
    );
  }

  const events = appState.events.sort((a, b) => a.start_at.getTime() - b.start_at.getTime());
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
          {events.length > 0 ? (
            events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No events yet</p>
                <p>Create your first family event to get started!</p>
              </CardContent>
            </Card>
          )}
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
