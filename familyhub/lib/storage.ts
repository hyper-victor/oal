// Simple localStorage-based data persistence for MVP
import { AppState, User, Post, Event, Album, Photo, Subgroup, FamilySettings } from './types';

const STORAGE_KEYS = {
  APP_STATE: 'familyhub_app_state',
  CURRENT_USER: 'familyhub_current_user',
} as const;

// Default data for new installations
const defaultFamilyMembers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@family.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    role: 'Family Admin',
    status: 'active',
    joined_at: new Date('2020-01-15'),
    last_seen: new Date(),
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@family.com',
    phone: '+1 (555) 234-5678',
    location: 'New York, NY',
    role: 'Member',
    status: 'active',
    joined_at: new Date('2020-01-15'),
    last_seen: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@family.com',
    phone: '+1 (555) 345-6789',
    location: 'Boston, MA',
    role: 'Member',
    status: 'active',
    joined_at: new Date('2020-01-15'),
    last_seen: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  },
];

const defaultSettings: FamilySettings = {
  family_name: 'The Johnson Family',
  privacy_level: 'Family Only',
  default_event_visibility: 'family',
};

const defaultSubgroups: Subgroup[] = [
  {
    id: '1',
    name: 'Parents',
    description: 'The original family unit',
    memberCount: 2,
    color: 'bg-blue-500',
    members: ['1', '2'],
  },
  {
    id: '2',
    name: 'Kids',
    description: 'All the children and grandchildren',
    memberCount: 1,
    color: 'bg-green-500',
    members: ['3'],
  },
];

// Storage utilities
export class FamilyHubStorage {
  private static getStorageKey(key: string): string {
    return `familyhub_${key}`;
  }

  private static saveToStorage<T>(key: string, data: T): void {
    try {
      localStorage.setItem(this.getStorageKey(key), JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  private static loadFromStorage<T>(key: string, defaultValue: T): T {
    try {
      const stored = localStorage.getItem(this.getStorageKey(key));
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        return this.convertDates(parsed) as T;
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
    return defaultValue;
  }

  private static convertDates(obj: unknown): unknown {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map(item => this.convertDates(item));
    }

    const converted: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string' && this.isDateString(value)) {
        converted[key] = new Date(value);
      } else if (typeof value === 'object' && value !== null) {
        converted[key] = this.convertDates(value);
      } else {
        converted[key] = value;
      }
    }
    return converted;
  }

  private static isDateString(str: string): boolean {
    // Check if string looks like a date
    return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(str) || 
           /^\d{4}-\d{2}-\d{2}/.test(str);
  }

  // App State Management
  static getAppState(): AppState {
    const defaultState: AppState = {
      currentUser: defaultFamilyMembers[0], // John Doe as default user
      familyMembers: defaultFamilyMembers,
      posts: [],
      events: [],
      albums: [],
      photos: [],
      subgroups: defaultSubgroups,
      settings: defaultSettings,
      invitations: [],
    };

    return this.loadFromStorage('app_state', defaultState);
  }

  static saveAppState(state: AppState): void {
    this.saveToStorage('app_state', state);
  }

  // Individual entity management
  static getCurrentUser(): User | null {
    return this.loadFromStorage('current_user', defaultFamilyMembers[0]);
  }

  static setCurrentUser(user: User): void {
    this.saveToStorage('current_user', user);
  }

  static getFamilyMembers(): User[] {
    const state = this.getAppState();
    return state.familyMembers;
  }

  static addFamilyMember(member: User): void {
    const state = this.getAppState();
    state.familyMembers.push(member);
    this.saveAppState(state);
  }

  static updateFamilyMember(updatedMember: User): void {
    const state = this.getAppState();
    const index = state.familyMembers.findIndex(m => m.id === updatedMember.id);
    if (index !== -1) {
      state.familyMembers[index] = updatedMember;
      this.saveAppState(state);
    }
  }

  static getPosts(): Post[] {
    const state = this.getAppState();
    return state.posts;
  }

  static addPost(post: Post): void {
    const state = this.getAppState();
    state.posts.unshift(post); // Add to beginning
    this.saveAppState(state);
  }

  static updatePost(updatedPost: Post): void {
    const state = this.getAppState();
    const index = state.posts.findIndex(p => p.id === updatedPost.id);
    if (index !== -1) {
      state.posts[index] = updatedPost;
      this.saveAppState(state);
    }
  }

  static getEvents(): Event[] {
    const state = this.getAppState();
    return state.events;
  }

  static addEvent(event: Event): void {
    const state = this.getAppState();
    state.events.push(event);
    this.saveAppState(state);
  }

  static updateEvent(updatedEvent: Event): void {
    const state = this.getAppState();
    const index = state.events.findIndex(e => e.id === updatedEvent.id);
    if (index !== -1) {
      state.events[index] = updatedEvent;
      this.saveAppState(state);
    }
  }

  static getAlbums(): Album[] {
    const state = this.getAppState();
    return state.albums;
  }

  static addAlbum(album: Album): void {
    const state = this.getAppState();
    state.albums.unshift(album); // Add to beginning
    this.saveAppState(state);
  }

  static getSettings(): FamilySettings {
    const state = this.getAppState();
    return state.settings;
  }

  static updateSettings(settings: FamilySettings): void {
    const state = this.getAppState();
    state.settings = settings;
    this.saveAppState(state);
  }

  static getSubgroups(): Subgroup[] {
    const state = this.getAppState();
    return state.subgroups;
  }

  // Utility functions
  static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static clearAllData(): void {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('familyhub_')) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Failed to clear data:', error);
    }
  }
}
