import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    description?: string;
    start_at: Date;
    end_at?: Date;
    all_day?: boolean;
    location?: string;
    visibility: "family" | "subgroup" | "private";
    invitees_count?: number;
  };
}

export function EventCard({ event }: EventCardProps) {
  const formatTime = (date: Date) => {
    return format(date, "h:mm a");
  };

  const formatDate = (date: Date) => {
    return format(date, "MMM d, yyyy");
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{event.title}</CardTitle>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            event.visibility === "family" 
              ? "bg-blue-100 text-blue-800" 
              : event.visibility === "subgroup"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}>
            {event.visibility}
          </span>
        </div>
        {event.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(event.start_at)}</span>
        </div>
        
        {!event.all_day && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {formatTime(event.start_at)}
              {event.end_at && ` - ${formatTime(event.end_at)}`}
            </span>
          </div>
        )}
        
        {event.location && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{event.location}</span>
          </div>
        )}
        
        {event.invitees_count && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{event.invitees_count} invited</span>
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1">
            Going
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Maybe
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Can&apos;t Go
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
