'use client';

import { useState, useEffect, useCallback } from 'react';
import { FamilyHubStorage } from '@/lib/storage';
import { 
  AppState, 
  User, 
  Post, 
  Event, 
  Album, 
  Subgroup, 
  FamilySettings,
  CreatePostData,
  CreateEventData,
  CreateAlbumData,
  InviteMemberData
} from '@/lib/types';

export function useFamilyData() {
  const [appState, setAppState] = useState<AppState | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize app state
  useEffect(() => {
    const state = FamilyHubStorage.getAppState();
    setAppState(state);
    setLoading(false);
  }, []);

  // Save state whenever it changes
  const saveState = useCallback((newState: AppState) => {
    FamilyHubStorage.saveAppState(newState);
    setAppState(newState);
  }, []);

  // Posts
  const addPost = useCallback((postData: CreatePostData) => {
    if (!appState) return;

    const newPost: Post = {
      id: FamilyHubStorage.generateId(),
      author: {
        id: appState.currentUser!.id,
        name: appState.currentUser!.name,
        avatar: appState.currentUser!.avatar,
      },
      content: postData.content,
      images: [], // TODO: Handle image uploads
      created_at: new Date(),
      likes_count: 0,
      comments_count: 0,
      is_liked: false,
      visibility: postData.visibility,
    };

    const updatedState = {
      ...appState,
      posts: [newPost, ...appState.posts],
    };

    saveState(updatedState);
    return newPost;
  }, [appState, saveState]);

  const likePost = useCallback((postId: string) => {
    if (!appState) return;

    const updatedPosts = appState.posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          is_liked: !post.is_liked,
          likes_count: post.is_liked ? post.likes_count - 1 : post.likes_count + 1,
        };
      }
      return post;
    });

    const updatedState = {
      ...appState,
      posts: updatedPosts,
    };

    saveState(updatedState);
  }, [appState, saveState]);

  // Events
  const addEvent = useCallback((eventData: CreateEventData) => {
    if (!appState) return;

    const newEvent: Event = {
      id: FamilyHubStorage.generateId(),
      title: eventData.title,
      description: eventData.description,
      start_at: eventData.start_at,
      end_at: eventData.end_at,
      all_day: eventData.all_day,
      location: eventData.location,
      visibility: eventData.visibility,
      invitees_count: appState.familyMembers.length,
      created_by: {
        id: appState.currentUser!.id,
        name: appState.currentUser!.name,
        avatar: appState.currentUser!.avatar,
      },
      created_at: new Date(),
      attendees: [],
    };

    const updatedState = {
      ...appState,
      events: [...appState.events, newEvent],
    };

    saveState(updatedState);
    return newEvent;
  }, [appState, saveState]);

  const updateEventAttendance = useCallback((eventId: string, status: 'going' | 'maybe' | 'cant_go') => {
    if (!appState) return;

    const updatedEvents = appState.events.map(event => {
      if (event.id === eventId) {
        const currentUser = appState.currentUser!;
        const existingAttendee = event.attendees?.find(a => a.user_id === currentUser.id);
        
        let updatedAttendees = event.attendees || [];
        
        if (existingAttendee) {
          updatedAttendees = updatedAttendees.map(a => 
            a.user_id === currentUser.id ? { ...a, status } : a
          );
        } else {
          updatedAttendees.push({
            user_id: currentUser.id,
            name: currentUser.name,
            avatar: currentUser.avatar,
            status,
          });
        }

        return {
          ...event,
          attendees: updatedAttendees,
        };
      }
      return event;
    });

    const updatedState = {
      ...appState,
      events: updatedEvents,
    };

    saveState(updatedState);
  }, [appState, saveState]);

  // Albums
  const addAlbum = useCallback((albumData: CreateAlbumData) => {
    if (!appState) return;

    const newAlbum: Album = {
      id: FamilyHubStorage.generateId(),
      title: albumData.title,
      description: albumData.description,
      photo_count: 0,
      created_at: new Date(),
      created_by: {
        id: appState.currentUser!.id,
        name: appState.currentUser!.name,
        avatar: appState.currentUser!.avatar,
      },
      visibility: albumData.visibility,
    };

    const updatedState = {
      ...appState,
      albums: [newAlbum, ...appState.albums],
    };

    saveState(updatedState);
    return newAlbum;
  }, [appState, saveState]);

  // Family Members
  const addFamilyMember = useCallback((memberData: InviteMemberData) => {
    if (!appState) return;

    const newMember: User = {
      id: FamilyHubStorage.generateId(),
      name: memberData.name,
      email: memberData.email,
      phone: memberData.phone,
      location: memberData.location,
      role: 'Member',
      status: 'pending',
      joined_at: new Date(),
    };

    const updatedState = {
      ...appState,
      familyMembers: [...appState.familyMembers, newMember],
    };

    saveState(updatedState);
    return newMember;
  }, [appState, saveState]);

  const updateFamilyMember = useCallback((updatedMember: User) => {
    if (!appState) return;

    const updatedMembers = appState.familyMembers.map(member =>
      member.id === updatedMember.id ? updatedMember : member
    );

    const updatedState = {
      ...appState,
      familyMembers: updatedMembers,
    };

    saveState(updatedState);
  }, [appState, saveState]);

  // Settings
  const updateSettings = useCallback((settings: FamilySettings) => {
    if (!appState) return;

    const updatedState = {
      ...appState,
      settings,
    };

    saveState(updatedState);
  }, [appState, saveState]);

  // Subgroups
  const addSubgroup = useCallback((name: string, description: string, color: string) => {
    if (!appState) return;

    const newSubgroup: Subgroup = {
      id: FamilyHubStorage.generateId(),
      name,
      description,
      memberCount: 0,
      color,
      members: [],
    };

    const updatedState = {
      ...appState,
      subgroups: [...appState.subgroups, newSubgroup],
    };

    saveState(updatedState);
    return newSubgroup;
  }, [appState, saveState]);

  return {
    appState,
    loading,
    // Posts
    addPost,
    likePost,
    // Events
    addEvent,
    updateEventAttendance,
    // Albums
    addAlbum,
    // Family Members
    addFamilyMember,
    updateFamilyMember,
    // Settings
    updateSettings,
    // Subgroups
    addSubgroup,
  };
}
