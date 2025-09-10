import { AppShell } from "@/components/shell";
import { PersonCard } from "@/components/cards/PersonCard";
import { InviteMemberDialog } from "@/components/forms/InviteMemberDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus, Search, Filter } from "lucide-react";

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
    birthday: new Date("1980-05-15"),
    relationship: "Head of Family",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@family.com",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
    avatar: undefined,
    role: "Member",
    birthday: new Date("1982-08-22"),
    relationship: "Spouse",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@family.com",
    phone: "+1 (555) 345-6789",
    location: "Boston, MA",
    avatar: undefined,
    role: "Member",
    birthday: new Date("2005-03-10"),
    relationship: "Child",
  },
  {
    id: "4",
    name: "Emma Johnson",
    email: "emma@family.com",
    phone: "+1 (555) 456-7890",
    location: "Boston, MA",
    avatar: undefined,
    role: "Member",
    birthday: new Date("2007-11-18"),
    relationship: "Child",
  },
  {
    id: "5",
    name: "Robert Johnson",
    email: "robert@family.com",
    phone: "+1 (555) 567-8901",
    location: "Miami, FL",
    avatar: undefined,
    role: "Member",
    birthday: new Date("1955-12-03"),
    relationship: "Parent",
  },
  {
    id: "6",
    name: "Anna Johnson",
    email: "anna@family.com",
    phone: "+1 (555) 678-9012",
    location: "Miami, FL",
    avatar: undefined,
    role: "Member",
    birthday: new Date("1958-07-14"),
    relationship: "Parent",
  },
  {
    id: "7",
    name: "Ben Johnson",
    email: "ben@family.com",
    phone: "+1 (555) 789-0123",
    location: "Chicago, IL",
    avatar: undefined,
    role: "Member",
    birthday: new Date("1985-01-25"),
    relationship: "Sibling",
  },
  {
    id: "8",
    name: "Carol Johnson",
    email: "carol@family.com",
    phone: "+1 (555) 890-1234",
    location: "Seattle, WA",
    avatar: undefined,
    role: "Member",
    birthday: new Date("1988-09-30"),
    relationship: "Sibling",
  },
];

export default function PeoplePage() {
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
          {familyMembers.map((member) => (
            <PersonCard key={member.id} person={member} />
          ))}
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
                  {new Set(familyMembers.map(m => m.location.split(',')[1]?.trim())).size}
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
