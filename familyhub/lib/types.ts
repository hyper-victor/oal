// Core data types for FamilyHub MVP

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  avatar?: string;
  role: 'Family Admin' | 'Member';
  status: 'active' | 'pending';
  joined_at: Date;
  last_seen?: Date;
}

export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  images: string[];
  created_at: Date;
  updated_at?: Date;
  likes_count: number;
  comments_count: number;
  is_liked: boolean;
  visibility: 'family' | 'subgroup' | 'private';
}

export interface Comment {
  id: string;
  post_id: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  created_at: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  start_at: Date;
  end_at?: Date;
  all_day: boolean;
  location?: string;
  visibility: 'family' | 'subgroup' | 'private';
  invitees_count: number;
  created_by: {
    id: string;
    name: string;
    avatar?: string;
  };
  created_at: Date;
  attendees?: EventAttendee[];
}

export interface EventAttendee {
  user_id: string;
  name: string;
  avatar?: string;
  status: 'going' | 'maybe' | 'cant_go';
}

export interface Album {
  id: string;
  title: string;
  description: string;
  cover_image?: string;
  photo_count: number;
  created_at: Date;
  created_by: {
    id: string;
    name: string;
    avatar?: string;
  };
  visibility: 'family' | 'subgroup' | 'private';
}

export interface Photo {
  id: string;
  album_id: string;
  url: string;
  caption?: string;
  uploaded_by: {
    id: string;
    name: string;
    avatar?: string;
  };
  uploaded_at: Date;
}

export interface Subgroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  color: string;
  members: string[]; // User IDs
}

export interface FamilySettings {
  family_name: string;
  privacy_level: 'Family Only' | 'Extended Family' | 'Friends & Family';
  default_event_visibility: 'family' | 'subgroup' | 'private';
}

// App state types
export interface AppState {
  currentUser: User | null;
  familyMembers: User[];
  posts: Post[];
  events: Event[];
  albums: Album[];
  photos: Photo[];
  subgroups: Subgroup[];
  settings: FamilySettings;
  invitations: FamilyInvitation[];
}

// Form types
export interface CreatePostData {
  content: string;
  images: File[];
  visibility: 'family' | 'subgroup' | 'private';
}

export interface CreateEventData {
  title: string;
  description: string;
  start_at: Date;
  end_at?: Date;
  all_day: boolean;
  location?: string;
  visibility: 'family' | 'subgroup' | 'private';
}

export interface CreateAlbumData {
  title: string;
  description: string;
  visibility: 'family' | 'subgroup' | 'private';
}

export interface InviteMemberData {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  role: 'Family Admin' | 'Member';
}

export interface FamilyInvitation {
  id: string;
  family_id: string;
  inviter_id: string;
  invitee_email: string;
  invitee_name?: string;
  role: 'Member' | 'Family Admin';
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  message?: string;
  expires_at: Date;
  created_at: Date;
  updated_at: Date;
  family?: {
    id: string;
    name: string;
  };
  inviter?: {
    id: string;
    name: string;
  };
}

export interface CreateFamilyData {
  name: string;
  privacy_level: 'Family Only' | 'Extended Family' | 'Public';
  default_event_visibility: 'family' | 'subgroup' | 'private';
}

export interface JoinFamilyData {
  family_code?: string;
  invitation_id?: string;
}
