import { User, Mail, Phone, MapPin, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

interface PersonCardProps {
  person: {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    location?: string;
    avatar?: string;
    role?: string;
    birthday?: Date;
    relationship?: string;
  };
}

export function PersonCard({ person }: PersonCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="text-center pb-3">
        <div className="flex flex-col items-center gap-3">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
            {person.avatar ? (
              <img 
                src={person.avatar} 
                alt={person.name}
                className="h-20 w-20 rounded-full object-cover"
              />
            ) : (
              <User className="h-10 w-10 text-muted-foreground" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{person.name}</h3>
            {person.role && (
              <p className="text-sm text-muted-foreground">{person.role}</p>
            )}
            {person.relationship && (
              <p className="text-sm text-primary">{person.relationship}</p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {person.email && (
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{person.email}</span>
          </div>
        )}
        
        {person.phone && (
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{person.phone}</span>
          </div>
        )}
        
        {person.location && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{person.location}</span>
          </div>
        )}
        
        {person.birthday && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Born {format(person.birthday, "MMM d, yyyy")}</span>
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1">
            Message
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Call
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
