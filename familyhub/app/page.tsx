'use client';

import { AppShell } from "@/components/shell";
import { PostComposer } from "@/components/forms/PostComposer";
import { PostCard } from "@/components/cards/PostCard";
import { EventCard } from "@/components/cards/EventCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Image, Bell } from "lucide-react";
import { CreateEventDialog } from "@/components/forms/CreateEventDialog";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function RightRail() {
  const { appState } = useSupabaseData();
  
  if (!appState) return null;

  const upcomingEvents = appState.events
    .filter(event => event.start_at > new Date())
    .sort((a, b) => a.start_at.getTime() - b.start_at.getTime())
    .slice(0, 3);

  const recentFamilyMembers = appState.familyMembers
    .filter(member => member.id !== appState.currentUser?.id)
    .slice(0, 3);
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
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <div key={event.id} className="space-y-2">
                <h4 className="font-medium">{event.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {event.start_at.toLocaleDateString()} at {event.start_at.toLocaleTimeString()}
                </p>
                {event.location && (
                  <p className="text-sm text-muted-foreground">{event.location}</p>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No upcoming events</p>
          )}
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
            {recentFamilyMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-medium">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">{member.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {member.last_seen 
                      ? `Last seen ${getTimeAgo(member.last_seen)}`
                      : 'Never seen'
                    }
                  </p>
                </div>
              </div>
            ))}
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

// Helper function to get time ago
function getTimeAgo(date: Date | string): string {
  const now = new Date();
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Check if date is valid
  if (isNaN(dateObj.getTime())) {
    return 'unknown';
  }
  
  const diffInMs = now.getTime() - dateObj.getTime();
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInHours < 1) return 'just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays < 7) return `${diffInDays}d ago`;
  return dateObj.toLocaleDateString();
}

export default function Dashboard() {
  const { appState, likePost, loading } = useSupabaseData();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
    }
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  if (!appState) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Welcome to FamilyHub</h1>
          <p className="text-muted-foreground mb-6">
            Get started by creating your family profile.
          </p>
          <Button>Get Started</Button>
        </div>
      </AppShell>
    );
  }

  const recentPosts = appState.posts.slice(0, 5);

  return (
    <AppShell rightRail={<RightRail />}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {appState.currentUser?.name}!</h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your family today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PostComposer />
            <div className="space-y-4">
              {recentPosts.length > 0 ? (
                recentPosts.map((post) => (
                  <PostCard key={post.id} post={post} onLike={() => likePost(post.id)} />
                ))
              ) : (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    <p>No posts yet. Be the first to share something with your family!</p>
                  </CardContent>
                </Card>
              )}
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
