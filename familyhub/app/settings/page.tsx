import { AppShell } from "@/components/shell";
import { InviteMemberDialog } from "@/components/forms/InviteMemberDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, MoreHorizontal, Shield, User, Mail, Phone, MapPin } from "lucide-react";

// Mock data
const familyMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@family.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    avatar: undefined,
    role: "Family Admin",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@family.com",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@family.com",
    phone: "+1 (555) 345-6789",
    location: "Boston, MA",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "4",
    name: "Emma Johnson",
    email: "emma@family.com",
    phone: "+1 (555) 456-7890",
    location: "Boston, MA",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "5",
    name: "Robert Johnson",
    email: "robert@family.com",
    phone: "+1 (555) 567-8901",
    location: "Miami, FL",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "6",
    name: "Anna Johnson",
    email: "anna@family.com",
    phone: "+1 (555) 678-9012",
    location: "Miami, FL",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
  {
    id: "7",
    name: "Ben Johnson",
    email: "ben@family.com",
    phone: "+1 (555) 789-0123",
    location: "Chicago, IL",
    avatar: undefined,
    role: "Member",
    status: "pending",
    joined_at: new Date("2024-01-10"),
  },
  {
    id: "8",
    name: "Carol Johnson",
    email: "carol@family.com",
    phone: "+1 (555) 890-1234",
    location: "Seattle, WA",
    avatar: undefined,
    role: "Member",
    status: "active",
    joined_at: new Date("2020-01-15"),
  },
];

function MemberRow({ member }: { member: typeof familyMembers[0] }) {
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

function MemberCard({ member }: { member: typeof familyMembers[0] }) {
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
                  <Input defaultValue="The Johnson Family" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Privacy Level</label>
                  <select className="w-full mt-1 p-2 border rounded-md">
                    <option>Family Only</option>
                    <option>Extended Family</option>
                    <option>Friends & Family</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Default Event Visibility</label>
                  <select className="w-full mt-1 p-2 border rounded-md">
                    <option>Family</option>
                    <option>Subgroup</option>
                    <option>Private</option>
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
