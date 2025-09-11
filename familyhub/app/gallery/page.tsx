"use client";
import { AppShell } from "@/components/shell";
import { AlbumCard } from "@/components/cards/AlbumCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image, Plus, Search, Filter, Grid, List } from "lucide-react";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function GalleryPage() {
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
          <h1 className="text-2xl font-bold mb-4">Family Gallery</h1>
          <p className="text-muted-foreground mb-6">
            Please create your family profile first.
          </p>
          <Button>Get Started</Button>
        </div>
      </AppShell>
    );
  }

  const albums = appState.albums || [];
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
          {albums.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No albums yet</p>
                <p>Create your first photo album to start sharing family memories!</p>
              </CardContent>
            </Card>
          ) : (
            albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Photos</CardTitle>
          </CardHeader>
          <CardContent>
            {appState.photos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No photos yet</p>
                <p>Upload your first photo to start building your family gallery!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {appState.photos.slice(0, 12).map((photo) => (
                  <div key={photo.id} className="aspect-square relative overflow-hidden rounded-lg cursor-pointer group">
                    <img 
                      src={photo.url}
                      alt={photo.caption || 'Family photo'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                  </div>
                ))}
              </div>
            )}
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
                <div className="text-3xl font-bold text-primary">{appState.photos.length}</div>
                <div className="text-sm text-muted-foreground">Total Photos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {new Set(appState.photos.map(photo => photo.uploaded_by)).size}
                </div>
                <div className="text-sm text-muted-foreground">Contributors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {albums.length > 0 ? Math.round(appState.photos.length / albums.length) : 0}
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
