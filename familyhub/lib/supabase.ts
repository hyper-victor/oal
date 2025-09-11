import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Only create Supabase client if we have valid credentials
export const supabase = supabaseUrl && supabaseAnonKey && supabaseUrl.includes('supabase.co') 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          location: string | null
          avatar_url: string | null
          role: 'Family Admin' | 'Member'
          status: 'active' | 'pending'
          joined_at: string
          last_seen: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          email: string
          phone?: string | null
          location?: string | null
          avatar_url?: string | null
          role?: 'Family Admin' | 'Member'
          status?: 'active' | 'pending'
          joined_at?: string
          last_seen?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          location?: string | null
          avatar_url?: string | null
          role?: 'Family Admin' | 'Member'
          status?: 'active' | 'pending'
          joined_at?: string
          last_seen?: string
          created_at?: string
          updated_at?: string
        }
      }
      families: {
        Row: {
          id: string
          name: string
          privacy_level: 'Family Only' | 'Extended Family' | 'Friends & Family'
          default_event_visibility: 'family' | 'subgroup' | 'private'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          privacy_level?: 'Family Only' | 'Extended Family' | 'Friends & Family'
          default_event_visibility?: 'family' | 'subgroup' | 'private'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          privacy_level?: 'Family Only' | 'Extended Family' | 'Friends & Family'
          default_event_visibility?: 'family' | 'subgroup' | 'private'
          created_at?: string
          updated_at?: string
        }
      }
      family_members: {
        Row: {
          id: string
          family_id: string
          user_id: string
          role: 'Family Admin' | 'Member'
          status: 'active' | 'pending'
          joined_at: string
        }
        Insert: {
          id?: string
          family_id: string
          user_id: string
          role?: 'Family Admin' | 'Member'
          status?: 'active' | 'pending'
          joined_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          user_id?: string
          role?: 'Family Admin' | 'Member'
          status?: 'active' | 'pending'
          joined_at?: string
        }
      }
      posts: {
        Row: {
          id: string
          family_id: string
          author_id: string
          content: string
          visibility: 'family' | 'subgroup' | 'private'
          likes_count: number
          comments_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          family_id: string
          author_id: string
          content: string
          visibility?: 'family' | 'subgroup' | 'private'
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          author_id?: string
          content?: string
          visibility?: 'family' | 'subgroup' | 'private'
          likes_count?: number
          comments_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          family_id: string
          created_by: string
          title: string
          description: string | null
          start_at: string
          end_at: string | null
          all_day: boolean
          location: string | null
          visibility: 'family' | 'subgroup' | 'private'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          family_id: string
          created_by: string
          title: string
          description?: string | null
          start_at: string
          end_at?: string | null
          all_day?: boolean
          location?: string | null
          visibility?: 'family' | 'subgroup' | 'private'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          created_by?: string
          title?: string
          description?: string | null
          start_at?: string
          end_at?: string | null
          all_day?: boolean
          location?: string | null
          visibility?: 'family' | 'subgroup' | 'private'
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
