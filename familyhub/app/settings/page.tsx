'use client';

import { AppShell } from "@/components/shell";
import { InviteMemberDialog } from "@/components/forms/InviteMemberDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, MoreHorizontal, Shield, Mail, Phone, MapPin } from "lucide-react";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { User } from "@/lib/types";

function MemberRow({ member }: { member: User }) {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-medium">
            {member.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{member.name}</p>
            {member.role === "Family Admin" && (
              <Shield className="h-4 w-4 text-primary" />
            )}
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span>{member.email}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>{member.phone}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{member.location}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant={member.status === "active" ? "default" : "secondary"}>
          {member.status}
        </Badge>
        <Badge variant="outline">
          {member.role}
        </Badge>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function MemberCard({ member }: { member: User }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-medium">
                {member.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium">{member.name}</p>
                {member.role === "Family Admin" && (
                  <Shield className="h-4 w-4 text-primary" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">{member.email}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3 text-muted-foreground" />
            <span>{member.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            <span>{member.location}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-2">
            <Badge variant={member.status === "active" ? "default" : "secondary"}>
              {member.status}
            </Badge>
            <Badge variant="outline">
              {member.role}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SettingsPage() {
  const { appState, updateSettings, loading } = useSupabaseData();

  if (loading || !appState) {
    return <div>Loading...</div>;
  }

  if (!appState.currentUser) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Family Settings</h1>
          <p className="text-muted-foreground mb-6">
            Please create your family profile first.
          </p>
          <Button>Get Started</Button>
        </div>
      </AppShell>
    );
  }

  const familyMembers = appState.familyMembers;
  const settings = appState.settings;

  const handleSettingsUpdate = (field: string, value: string) => {
    const updatedSettings = { ...settings, [field]: value };
    updateSettings(updatedSettings);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Settings</h1>
            <p className="text-muted-foreground">
              Manage your family members and hub settings.
            </p>
          </div>
          <InviteMemberDialog>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Member
            </Button>
          </InviteMemberDialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Family Members</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search members..."
                        className="pl-10 w-64"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Desktop view - table */}
                <div className="hidden md:block space-y-2">
                  {familyMembers.map((member) => (
                    <MemberRow key={member.id} member={member} />
                  ))}
                </div>
                
                {/* Mobile view - cards */}
                <div className="md:hidden space-y-4">
                  {familyMembers.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Family Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">{familyMembers.length}</div>
                    <div className="text-sm text-muted-foreground">Total Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">
                      {familyMembers.filter(m => m.status === "active").length}
                    </div>
                    <div className="text-sm text-muted-foreground">Active Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">
                      {familyMembers.filter(m => m.role === "Family Admin").length}
                    </div>
                    <div className="text-sm text-muted-foreground">Admins</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hub Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Family Name</label>
                  <Input 
                    defaultValue={settings.family_name} 
                    className="mt-1" 
                    onChange={(e) => handleSettingsUpdate('family_name', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Privacy Level</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={settings.privacy_level}
                    onChange={(e) => handleSettingsUpdate('privacy_level', e.target.value)}
                  >
                    <option value="Family Only">Family Only</option>
                    <option value="Extended Family">Extended Family</option>
                    <option value="Friends & Family">Friends & Family</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Default Event Visibility</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={settings.default_event_visibility}
                    onChange={(e) => handleSettingsUpdate('default_event_visibility', e.target.value)}
                  >
                    <option value="family">Family</option>
                    <option value="subgroup">Subgroup</option>
                    <option value="private">Private</option>
                  </select>
                </div>
                <Button className="w-full">Save Settings</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
