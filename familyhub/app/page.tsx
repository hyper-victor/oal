import { AppShell } from "@/components/shell";
import { PostComposer } from "@/components/forms/PostComposer";
import { PostCard } from "@/components/cards/PostCard";
import { EventCard } from "@/components/cards/EventCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Image, Bell } from "lucide-react";
import { CreateEventDialog } from "@/components/forms/CreateEventDialog";

// Mock data
const recentPosts = [
  {
    id: "1",
    author: { name: "Sarah Johnson", avatar: undefined },
    content: "Had an amazing time at the family reunion yesterday! So great to see everyone together.",
    images: [],
    created_at: new Date("2024-01-15T10:30:00"),
    likes_count: 12,
    comments_count: 5,
    is_liked: false,
  },
  {
    id: "2",
    author: { name: "Mike Johnson", avatar: undefined },
    content: "Check out this beautiful sunset from our vacation!",
    images: ["https://picsum.photos/400/300?random=1"],
    created_at: new Date("2024-01-14T18:45:00"),
    likes_count: 8,
    comments_count: 3,
    is_liked: true,
  },
];

const upcomingEvents = [
  {
    id: "1",
    title: "Family Game Night",
    description: "Join us for board games and pizza!",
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
    description: "Celebrating Grandma's 80th birthday with the whole family.",
    start_at: new Date("2024-01-25T12:00:00"),
    all_day: true,
    location: "Community Center",
    visibility: "family" as const,
    invitees_count: 15,
  },
];

function RightRail() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="space-y-2">
              <h4 className="font-medium">{event.title}</h4>
              <p className="text-sm text-muted-foreground">
                {event.start_at.toLocaleDateString()} at {event.start_at.toLocaleTimeString()}
              </p>
              {event.location && (
                <p className="text-sm text-muted-foreground">{event.location}</p>
              )}
            </div>
          ))}
          <CreateEventDialog>
            <Button variant="outline" className="w-full">
              <Calendar className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </CreateEventDialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Family Members
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-medium">SJ</span>
              </div>
              <div>
                <p className="text-sm font-medium">Sarah Johnson</p>
                <p className="text-xs text-muted-foreground">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-medium">MJ</span>
              </div>
              <div>
                <p className="text-sm font-medium">Mike Johnson</p>
                <p className="text-xs text-muted-foreground">Last seen 2h ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-medium">EJ</span>
              </div>
              <div>
                <p className="text-sm font-medium">Emma Johnson</p>
                <p className="text-xs text-muted-foreground">Last seen 1d ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <p>Sarah shared a photo in the gallery</p>
              <p className="text-xs text-muted-foreground">2 hours ago</p>
            </div>
            <div>
              <p>Mike created a new event</p>
              <p className="text-xs text-muted-foreground">1 day ago</p>
            </div>
            <div>
              <p>Emma updated her profile</p>
              <p className="text-xs text-muted-foreground">3 days ago</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Dashboard() {
  return (
    <AppShell rightRail={<RightRail />}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Here's what's happening with your family today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PostComposer />
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <CreateEventDialog>
                  <Button className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Create Event
                  </Button>
                </CreateEventDialog>
                <Button variant="outline" className="w-full justify-start">
                  <Image className="h-4 w-4 mr-2" />
                  Share Photos
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Invite Member
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
