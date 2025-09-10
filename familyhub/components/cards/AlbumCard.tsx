import { Images, Calendar, User } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { format } from "date-fns";

interface AlbumCardProps {
  album: {
    id: string;
    title: string;
    description?: string;
    cover_image?: string;
    photo_count: number;
    created_at: Date;
    created_by: {
      name: string;
      avatar?: string;
    };
  };
}

export function AlbumCard({ album }: AlbumCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
        {album.cover_image ? (
          <img 
            src={album.cover_image} 
            alt={album.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Images className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
          {album.photo_count} photos
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <h3 className="font-semibold text-lg line-clamp-1">{album.title}</h3>
        {album.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {album.description}
          </p>
        )}
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{album.created_by.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{format(album.created_at, "MMM d")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
