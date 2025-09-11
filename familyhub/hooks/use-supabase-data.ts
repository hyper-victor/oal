"use client";
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { AppState, CreatePostData, CreateEventData, InviteMemberData, FamilySettings } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from './use-auth';

export function useSupabaseData() {
  const [appState, setAppState] = useState<AppState | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Load initial data from Supabase
  useEffect(() => {
    if (user) {
      loadData();
    } else {
      setAppState(null);
      setLoading(false);
    }
  }, [user]);

  const loadData = useCallback(async () => {
    if (!supabase) {
      console.warn('Supabase not available');
      setAppState({
        currentUser: null,
        familyMembers: [],
        posts: [],
        events: [],
        albums: [],
        photos: [],
        subgroups: [],
        settings: {
          family_name: 'My Family',
          privacy_level: 'Family Only',
          default_event_visibility: 'family'
        }
      });
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Load users
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (usersError) throw usersError;

      // Load posts
      const { data: posts, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (postsError) throw postsError;

      // Load events
      const { data: events, error: eventsError } = await supabase
        .from('events')
        .select('*')
        .order('start_at', { ascending: true });

      if (eventsError) throw eventsError;

      // Create app state - use authenticated user
      const currentUser = user ? {
        id: user.id,
        name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
        email: user.email || '',
        role: 'Family Admin' as const,
        status: 'active' as const,
        joined_at: new Date(),
        last_seen: new Date()
      } : null;

      const appState: AppState = {
        currentUser,
        familyMembers: users || [],
        posts: posts?.map(post => {
          // Find the author from users array
          const author = users?.find(user => user.id === post.author_id);
          return {
            ...post,
            created_at: new Date(post.created_at),
            is_liked: false, // TODO: Implement likes
            author: {
              id: post.author_id,
              name: author?.name || 'Unknown User',
              avatar: author?.avatar_url || undefined
            },
            images: []
          };
        }) || [],
        events: events?.map(event => {
          // Find the creator from users array
          const creator = users?.find(user => user.id === event.created_by);
          return {
            ...event,
            start_at: new Date(event.start_at),
            end_at: event.end_at ? new Date(event.end_at) : undefined,
            created_at: new Date(event.created_at),
            invitees_count: 0,
            created_by: {
              id: event.created_by,
              name: creator?.name || 'Unknown User',
              avatar: creator?.avatar_url || undefined
            }
          };
        }) || [],
        albums: [],
        photos: [],
        subgroups: [],
        settings: {
          family_name: 'My Family',
          privacy_level: 'Family Only',
          default_event_visibility: 'family'
        }
      };

      setAppState(appState);
    } catch (error) {
      console.error('Error loading data from Supabase:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const addPost = useCallback(async (postData: CreatePostData) => {
    if (!supabase || !appState || !appState.currentUser) return;

    try {
      // First, ensure we have a family
      let familyId = uuidv4();
      
      // Check if family exists, if not create one
      const { data: existingFamilies } = await supabase
        .from('families')
        .select('id')
        .limit(1);
      
      if (!existingFamilies || existingFamilies.length === 0) {
        // Create a default family
        const { data: newFamily, error: familyError } = await supabase
          .from('families')
          .insert([{
            id: familyId,
            name: 'My Family',
            privacy_level: 'Family Only',
            default_event_visibility: 'family'
          }])
          .select()
          .single();
        
        if (familyError) throw familyError;
        console.log('Created default family:', newFamily);
      } else {
        familyId = existingFamilies[0].id;
      }

      // Ensure the current user exists in the users table
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('id', appState.currentUser.id)
        .single();

      if (!existingUser) {
        // Create the user in the users table
        const { error: userError } = await supabase
          .from('users')
          .insert([{
            id: appState.currentUser.id,
            name: appState.currentUser.name,
            email: appState.currentUser.email,
            phone: null,
            location: null,
            avatar_url: null,
            role: appState.currentUser.role,
            status: appState.currentUser.status,
            joined_at: appState.currentUser.joined_at.toISOString(),
            last_seen: appState.currentUser.last_seen?.toISOString() || new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }]);

        if (userError) throw userError;
        console.log('Created user in database:', appState.currentUser.id);
      }

      const newPost = {
        id: uuidv4(),
        family_id: familyId,
        author_id: appState.currentUser.id,
        content: postData.content,
        visibility: postData.visibility,
        likes_count: 0,
        comments_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('posts')
        .insert([newPost]);

      if (error) throw error;

      // Update local state immediately
      console.log('Updating local state with new post:', newPost);
      setAppState(prev => {
        if (!prev || !appState.currentUser) {
          console.log('Cannot update state - prev or currentUser is null');
          return prev;
        }
        
        const newPostWithAuthor = {
          ...newPost,
          created_at: new Date(newPost.created_at),
          updated_at: new Date(newPost.updated_at),
          is_liked: false,
          author: {
            id: appState.currentUser.id,
            name: appState.currentUser.name,
            avatar: appState.currentUser.avatar || undefined
          },
          images: []
        };
        
        console.log('New post with author:', newPostWithAuthor);
        return {
          ...prev,
          posts: [newPostWithAuthor, ...prev.posts]
        };
      });

    } catch (error) {
      console.error('Error adding post:', error);
      // Fallback: reload data from database
      if (supabase) {
        loadData();
      }
    }
  }, [appState, supabase, loadData]);

  const likePost = useCallback(async (postId: string) => {
    if (!supabase || !appState) return;

    try {
      // Update likes count in database
      const { error } = await supabase
        .from('posts')
        .update({ 
          updated_at: new Date().toISOString()
        })
        .eq('id', postId);

      if (error) throw error;

      // Update local state
      setAppState(prev => prev ? {
        ...prev,
        posts: prev.posts.map(post => 
          post.id === postId 
            ? { ...post, likes_count: post.likes_count + 1, is_liked: true }
            : post
        )
      } : null);

    } catch (error) {
      console.error('Error liking post:', error);
    }
  }, [appState, supabase]);

  const addEvent = useCallback(async (eventData: CreateEventData) => {
    if (!supabase || !appState || !appState.currentUser) return;

    try {
      // First, ensure we have a family
      let familyId = uuidv4();
      
      // Check if family exists, if not create one
      const { data: existingFamilies } = await supabase
        .from('families')
        .select('id')
        .limit(1);
      
      if (!existingFamilies || existingFamilies.length === 0) {
        // Create a default family
        const { data: newFamily, error: familyError } = await supabase
          .from('families')
          .insert([{
            id: familyId,
            name: 'My Family',
            privacy_level: 'Family Only',
            default_event_visibility: 'family'
          }])
          .select()
          .single();
        
        if (familyError) throw familyError;
        console.log('Created default family:', newFamily);
      } else {
        familyId = existingFamilies[0].id;
      }

      // Ensure the current user exists in the users table
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('id', appState.currentUser.id)
        .single();

      if (!existingUser) {
        // Create the user in the users table
        const { error: userError } = await supabase
          .from('users')
          .insert([{
            id: appState.currentUser.id,
            name: appState.currentUser.name,
            email: appState.currentUser.email,
            phone: null,
            location: null,
            avatar_url: null,
            role: appState.currentUser.role,
            status: appState.currentUser.status,
            joined_at: appState.currentUser.joined_at.toISOString(),
            last_seen: appState.currentUser.last_seen?.toISOString() || new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }]);

        if (userError) throw userError;
        console.log('Created user in database:', appState.currentUser.id);
      }

      const newEvent = {
        id: uuidv4(),
        family_id: familyId,
        created_by: appState.currentUser.id,
        title: eventData.title,
        description: eventData.description,
        start_at: eventData.start_at,
        end_at: eventData.end_at,
        all_day: eventData.all_day,
        location: eventData.location,
        visibility: eventData.visibility,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('events')
        .insert([newEvent]);

      if (error) throw error;

      // Update local state immediately
      console.log('Updating local state with new event:', newEvent);
      setAppState(prev => {
        if (!prev || !appState.currentUser) {
          console.log('Cannot update state - prev or currentUser is null');
          return prev;
        }
        
        const newEventWithCreator = {
          ...newEvent,
          start_at: new Date(newEvent.start_at),
          end_at: newEvent.end_at ? new Date(newEvent.end_at) : undefined,
          created_at: new Date(newEvent.created_at),
          invitees_count: 0,
          created_by: {
            id: appState.currentUser.id,
            name: appState.currentUser.name,
            avatar: appState.currentUser.avatar || undefined
          }
        };
        
        console.log('New event with creator:', newEventWithCreator);
        return {
          ...prev,
          events: [newEventWithCreator, ...prev.events]
        };
      });

    } catch (error) {
      console.error('Error adding event:', error);
      // Fallback: reload data from database
      if (supabase) {
        loadData();
      }
    }
  }, [appState, supabase, loadData]);

  const addFamilyMember = useCallback(async (memberData: InviteMemberData) => {
    if (!supabase || !appState) return;

    try {
      // First, ensure we have a family
      let familyId = uuidv4();
      
      // Check if family exists, if not create one
      const { data: existingFamilies } = await supabase
        .from('families')
        .select('id')
        .limit(1);
      
      if (!existingFamilies || existingFamilies.length === 0) {
        // Create a default family
        const { data: newFamily, error: familyError } = await supabase
          .from('families')
          .insert([{
            id: familyId,
            name: 'My Family',
            privacy_level: 'Family Only',
            default_event_visibility: 'family'
          }])
          .select()
          .single();
        
        if (familyError) throw familyError;
        console.log('Created default family:', newFamily);
      } else {
        familyId = existingFamilies[0].id;
      }

      const newUser = {
        id: uuidv4(),
        name: memberData.name,
        email: memberData.email,
        phone: memberData.phone || null,
        location: memberData.location || null,
        avatar_url: null,
        role: memberData.role,
        status: 'pending' as const,
        joined_at: new Date().toISOString(),
        last_seen: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { error: userError } = await supabase
        .from('users')
        .insert([newUser]);

      if (userError) throw userError;

      // Add to family_members table
      const { error: familyMemberError } = await supabase
        .from('family_members')
        .insert([{
          family_id: familyId,
          user_id: newUser.id,
          role: newUser.role,
          status: newUser.status,
          joined_at: newUser.joined_at
        }]);

      if (familyMemberError) throw familyMemberError;

      // Update local state
      setAppState(prev => prev ? {
        ...prev,
        familyMembers: [...prev.familyMembers, {
          ...newUser,
          phone: newUser.phone || undefined,
          location: newUser.location || undefined,
          avatar: newUser.avatar_url || undefined,
          joined_at: new Date(newUser.joined_at),
          last_seen: new Date(newUser.last_seen)
        }]
      } : null);

    } catch (error) {
      console.error('Error adding family member:', error);
    }
  }, [appState, supabase]);

  const updateSettings = useCallback(async (settings: FamilySettings) => {
    if (!supabase || !appState) return;

    try {
      // Update family settings in database
      const { error } = await supabase
        .from('families')
        .update({
          name: settings.family_name,
          privacy_level: settings.privacy_level,
          default_event_visibility: settings.default_event_visibility,
          updated_at: new Date().toISOString()
        })
        .eq('id', 'default-family-id'); // TODO: Get from current family

      if (error) throw error;

      // Update local state
      setAppState(prev => prev ? {
        ...prev,
        settings
      } : null);

    } catch (error) {
      console.error('Error updating settings:', error);
    }
  }, [appState, supabase]);

  return {
    appState,
    loading,
    addPost,
    likePost,
    addEvent,
    addFamilyMember,
    updateSettings,
    refreshData: loadData
  };
}
