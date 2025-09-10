import { AppShell } from "@/components/shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus, Settings } from "lucide-react";

// Mock data
const subgroups = [
  {
    id: "1",
    name: "Parents",
    description: "The original family unit",
    memberCount: 2,
    color: "bg-blue-500",
  },
  {
    id: "2",
    name: "Kids",
    description: "All the children and grandchildren",
    memberCount: 8,
    color: "bg-green-500",
  },
  {
    id: "3",
    name: "Extended Family",
    description: "Aunts, uncles, and cousins",
    memberCount: 12,
    color: "bg-purple-500",
  },
  {
    id: "4",
    name: "Vacation Planning",
    description: "Planning our annual family vacation",
    memberCount: 6,
    color: "bg-orange-500",
  },
];

export default function SubgroupsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Subgroups</h1>
            <p className="text-muted-foreground">
              Organize your family into smaller groups for better communication.
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Subgroup
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subgroups.map((subgroup) => (
            <Card key={subgroup.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-12 w-12 rounded-lg ${subgroup.color} flex items-center justify-center`}>
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{subgroup.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {subgroup.memberCount} members
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {subgroup.description}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    View Members
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Chat
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Family Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium">
                      {["JD", "SJ", "MJ", "EJ", "RJ", "AJ", "BJ", "CJ", "DJ", "FJ", "GJ", "HJ"][i]}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">
                      {["John Doe", "Sarah Johnson", "Mike Johnson", "Emma Johnson", "Robert Johnson", "Anna Johnson", "Ben Johnson", "Carol Johnson", "David Johnson", "Frank Johnson", "Grace Johnson", "Henry Johnson"][i]}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {["Admin", "Member", "Member", "Member", "Member", "Member", "Member", "Member", "Member", "Member", "Member", "Member"][i]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
