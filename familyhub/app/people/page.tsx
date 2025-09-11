"use client";
import { AppShell } from "@/components/shell";
import { PersonCard } from "@/components/cards/PersonCard";
import { InviteMemberDialog } from "@/components/forms/InviteMemberDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus, Search, Filter } from "lucide-react";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PeoplePage() {
  const { appState, loading } = useSupabaseData();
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
          <h1 className="text-2xl font-bold mb-4">Family Members</h1>
          <p className="text-muted-foreground mb-6">
            Please create your family profile first.
          </p>
          <Button>Get Started</Button>
        </div>
      </AppShell>
    );
  }

  const familyMembers = appState.familyMembers || [];
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Members</h1>
            <p className="text-muted-foreground">
              Connect with your family members and manage their information.
            </p>
          </div>
          <InviteMemberDialog>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Member
            </Button>
          </InviteMemberDialog>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search family members..."
                className="pl-10"
              />
            </div>
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {familyMembers.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center text-muted-foreground">
                <UserPlus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No family members yet</p>
                <p>Invite your first family member to get started!</p>
              </CardContent>
            </Card>
          ) : (
            familyMembers.map((member) => (
              <PersonCard key={member.id} person={member} />
            ))
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Family Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{familyMembers.length}</div>
                <div className="text-sm text-muted-foreground">Total Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {familyMembers.filter(m => m.role === "Family Admin").length}
                </div>
                <div className="text-sm text-muted-foreground">Admins</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {new Set(familyMembers.filter(m => m.location).map(m => m.location?.split(',')[1]?.trim())).size}
                </div>
                <div className="text-sm text-muted-foreground">Cities</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
