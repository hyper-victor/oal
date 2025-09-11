import { AppShell } from "@/components/shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, Share, MoreHorizontal } from "lucide-react";
import { format } from "date-fns";

interface EventDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Mock data - in a real app, this would be fetched based on the ID
const event = {
  id: "1",
  title: "Family Game Night",
  description: "Join us for board games and pizza! Bring your favorite games and snacks. We'll have a variety of board games available, but feel free to bring your own favorites. Pizza and drinks will be provided, but feel free to bring additional snacks if you'd like.",
  start_at: new Date("2024-01-20T18:00:00"),
  end_at: new Date("2024-01-20T22:00:00"),
  all_day: false,
  location: "123 Main St, Family Home",
  visibility: "family" as const,
  invitees_count: 8,
  created_by: {
    name: "Sarah Johnson",
    avatar: undefined,
  },
  created_at: new Date("2024-01-10T10:00:00"),
};

const attendees = [
  { name: "John Doe", status: "going", avatar: undefined },
  { name: "Sarah Johnson", status: "going", avatar: undefined },
  { name: "Mike Johnson", status: "maybe", avatar: undefined },
  { name: "Emma Johnson", status: "going", avatar: undefined },
  { name: "Robert Johnson", status: "cant_go", avatar: undefined },
  { name: "Anna Johnson", status: "going", avatar: undefined },
  { name: "Ben Johnson", status: "maybe", avatar: undefined },
  { name: "Carol Johnson", status: "going", avatar: undefined },
];

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const formatTime = (date: Date) => {
    return format(date, "h:mm a");
  };

  const formatDate = (date: Date) => {
    return format(date, "EEEE, MMMM d, yyyy");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "going":
        return "bg-green-100 text-green-800";
      case "maybe":
        return "bg-yellow-100 text-yellow-800";
      case "cant_go":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "going":
        return "Going";
      case "maybe":
        return "Maybe";
      case "cant_go":
        return "Can't Go";
      default:
        return "No Response";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{event.title}</h1>
            <p className="text-muted-foreground">
              Created by {event.created_by.name} • {format(event.created_at, "MMM d, yyyy")}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{formatDate(event.start_at)}</p>
                    {!event.all_day && (
                      <p className="text-sm text-muted-foreground">
                        {formatTime(event.start_at)} - {event.end_at && formatTime(event.end_at)}
                      </p>
                    )}
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Visibility</p>
                    <p className="text-sm text-muted-foreground capitalize">{event.visibility}</p>
                  </div>
                </div>

                {event.description && (
                  <div>
                    <p className="font-medium mb-2">Description</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>RSVP</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  Going
                </Button>
                <Button variant="outline" className="w-full">
                  Maybe
                </Button>
                <Button variant="outline" className="w-full">
                  Can&apos;t Go
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendees ({attendees.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {attendees.map((attendee, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-medium">
                            {attendee.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="text-sm font-medium">{attendee.name}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(attendee.status)}`}>
                        {getStatusText(attendee.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
