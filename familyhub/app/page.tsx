'use client';

import { AppShell } from "@/components/shell";
import { PostComposer } from "@/components/forms/PostComposer";
import { PostCard } from "@/components/cards/PostCard";
import { EventCard } from "@/components/cards/EventCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Image, Bell, Settings } from "lucide-react";
import { CreateEventDialog } from "@/components/forms/CreateEventDialog";
import { InviteMemberDialog } from "@/components/forms/InviteMemberDialog";
import { FamilyManagementDialog } from "@/components/forms/FamilyManagementDialog";
import { OnboardingDialog } from "@/components/forms/OnboardingDialog";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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
          {appState.posts.length > 0 || appState.events.length > 0 ? (
            <div className="space-y-3 text-sm">
              {appState.posts.slice(0, 3).map((post) => (
                <div key={post.id}>
                  <p>{post.author.name} shared a post</p>
                  <p className="text-xs text-muted-foreground">
                    {getTimeAgo(post.created_at)}
                  </p>
                </div>
              ))}
              {appState.events.slice(0, 2).map((event) => (
                <div key={event.id}>
                  <p>Someone created an event: {event.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {getTimeAgo(event.created_at)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-muted-foreground">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No recent activity</p>
              <p className="text-xs">Start by creating a post or event!</p>
            </div>
          )}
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
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
    }
  }, [user, authLoading, router]);

  // Show onboarding for new users without a family
  useEffect(() => {
    if (appState && user && !loading) {
      // Check if user is a member of any family
      const isFamilyMember = appState.familyMembers.some(member => member.id === user.id);
      const hasInvitations = appState.invitations.length > 0;
      
      // Show onboarding if user is not a family member and has no pending invitations
      if (!isFamilyMember && !hasInvitations) {
        setShowOnboarding(true);
      }
    }
  }, [appState, user, loading]);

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
            Get started by creating your first post or inviting family members.
          </p>
          <div className="space-x-4">
            <Button onClick={() => window.location.reload()}>
              Refresh
            </Button>
            <Button variant="outline" onClick={() => setShowOnboarding(true)}>
              Invite Family Members
            </Button>
          </div>
        </div>
      </AppShell>
    );
  }

  const recentPosts = appState.posts.slice(0, 5);

  return (
    <>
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
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => router.push('/gallery')}
                >
                  <Image className="h-4 w-4 mr-2" />
                  Share Photos
                </Button>
                <InviteMemberDialog>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Invite Member
                  </Button>
                </InviteMemberDialog>
                <FamilyManagementDialog>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Family
                  </Button>
                </FamilyManagementDialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>

    {/* Onboarding Dialog */}
    <OnboardingDialog 
      isOpen={showOnboarding} 
      onClose={() => setShowOnboarding(false)} 
    />
    </>
  );
}
