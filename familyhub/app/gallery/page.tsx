import { AppShell } from "@/components/shell";
import { AlbumCard } from "@/components/cards/AlbumCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image, Plus, Search, Filter, Grid, List } from "lucide-react";

// Mock data
const albums = [
  {
    id: "1",
    title: "Family Reunion 2024",
    description: "Our annual family reunion at the beach house",
    cover_image: "https://picsum.photos/400/300?random=1",
    photo_count: 45,
    created_at: new Date("2024-01-15T10:00:00"),
    created_by: {
      name: "Sarah Johnson",
      avatar: undefined,
    },
  },
  {
    id: "2",
    title: "Christmas 2023",
    description: "Holiday celebrations with the whole family",
    cover_image: "https://picsum.photos/400/300?random=2",
    photo_count: 32,
    created_at: new Date("2023-12-25T15:00:00"),
    created_by: {
      name: "John Doe",
      avatar: undefined,
    },
  },
  {
    id: "3",
    title: "Kids' Soccer Season",
    description: "Mike and Emma's soccer games this season",
    cover_image: "https://picsum.photos/400/300?random=3",
    photo_count: 28,
    created_at: new Date("2024-01-10T14:00:00"),
    created_by: {
      name: "Mike Johnson",
      avatar: undefined,
    },
  },
  {
    id: "4",
    title: "Vacation Memories",
    description: "Our family trip to the mountains",
    cover_image: "https://picsum.photos/400/300?random=4",
    photo_count: 67,
    created_at: new Date("2023-11-20T09:00:00"),
    created_by: {
      name: "Emma Johnson",
      avatar: undefined,
    },
  },
  {
    id: "5",
    title: "Birthday Celebrations",
    description: "All the birthday parties this year",
    cover_image: "https://picsum.photos/400/300?random=5",
    photo_count: 23,
    created_at: new Date("2024-01-05T12:00:00"),
    created_by: {
      name: "Anna Johnson",
      avatar: undefined,
    },
  },
  {
    id: "6",
    title: "Wedding Photos",
    description: "Ben and Carol's wedding celebration",
    cover_image: "https://picsum.photos/400/300?random=6",
    photo_count: 89,
    created_at: new Date("2023-10-15T16:00:00"),
    created_by: {
      name: "Carol Johnson",
      avatar: undefined,
    },
  },
];

export default function GalleryPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Gallery</h1>
            <p className="text-muted-foreground">
              Share and organize your family memories in photo albums.
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Album
          </Button>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search albums..."
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <List className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Photos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="aspect-square relative overflow-hidden rounded-lg cursor-pointer group">
                  <img 
                    src={`https://picsum.photos/200/200?random=${i + 10}`}
                    alt={`Recent photo ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gallery Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{albums.length}</div>
                <div className="text-sm text-muted-foreground">Albums</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {albums.reduce((sum, album) => sum + album.photo_count, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Photos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {new Set(albums.map(album => album.created_by.name)).size}
                </div>
                <div className="text-sm text-muted-foreground">Contributors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {Math.round(albums.reduce((sum, album) => sum + album.photo_count, 0) / albums.length)}
                </div>
                <div className="text-sm text-muted-foreground">Avg Photos/Album</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
