"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Image, Smile, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useSupabaseData } from "@/hooks/use-supabase-data";
import { CreatePostData } from "@/lib/types";

const postComposerSchema = z.object({
  content: z.string().min(1, "Post content is required"),
  visibility: z.enum(["family", "subgroup", "private"]),
});

type PostComposerForm = z.infer<typeof postComposerSchema>;

interface PostComposerProps {
  onPost?: (data: PostComposerForm) => void;
}

export function PostComposer({ onPost }: PostComposerProps) {
  const [images, setImages] = useState<string[]>([]);
  const { addPost, appState } = useSupabaseData();

  const form = useForm<PostComposerForm>({
    resolver: zodResolver(postComposerSchema),
    defaultValues: {
      content: "",
      visibility: "family",
    },
  });

  const onSubmit = (data: PostComposerForm) => {
    if (!appState?.currentUser) {
      toast.error("You must be logged in to create a post");
      return;
    }

    const postData: CreatePostData = {
      content: data.content,
      images: [], // TODO: Handle file uploads
      visibility: data.visibility,
    };

    try {
      addPost(postData);
      toast.success("Post created successfully!");
      form.reset();
      setImages([]);
      onPost?.(data);
    } catch (error) {
      toast.error("Failed to create post");
      console.error("Error creating post:", error);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  if (!appState?.currentUser) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-medium">
              {appState.currentUser.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-medium">What&apos;s happening?</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea 
                      placeholder="Share what&apos;s on your mind..."
                      className="min-h-[100px] resize-none border-0 p-0 focus-visible:ring-0"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img 
                      src={image} 
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-black/70"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button type="button" variant="ghost" size="icon">
                    <Image className="h-4 w-4" />
                  </Button>
                </label>
                
                <Button type="button" variant="ghost" size="icon">
                  <Smile className="h-4 w-4" />
                </Button>
                
                <Button type="button" variant="ghost" size="icon">
                  <MapPin className="h-4 w-4" />
                </Button>
                
                <Button type="button" variant="ghost" size="icon">
                  <Users className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <FormField
                  control={form.control}
                  name="visibility"
                  render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="family">Family</SelectItem>
                          <SelectItem value="subgroup">Subgroup</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                
                <Button type="submit" size="sm">
                  Post
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
