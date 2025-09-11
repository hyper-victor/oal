-- Simple FamilyHub Schema - Start with this first!

-- Create users table
CREATE TABLE public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  location TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'Member' CHECK (role IN ('Family Admin', 'Member')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending')),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create families table
CREATE TABLE public.families (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  privacy_level TEXT DEFAULT 'Family Only' CHECK (privacy_level IN ('Family Only', 'Extended Family', 'Friends & Family')),
  default_event_visibility TEXT DEFAULT 'family' CHECK (default_event_visibility IN ('family', 'subgroup', 'private')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create family_members table
CREATE TABLE public.family_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.families(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'Member' CHECK (role IN ('Family Admin', 'Member')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending')),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(family_id, user_id)
);

-- Create posts table
CREATE TABLE public.posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.families(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  visibility TEXT DEFAULT 'family' CHECK (visibility IN ('family', 'subgroup', 'private')),
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create events table
CREATE TABLE public.events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.families(id) ON DELETE CASCADE,
  created_by UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_at TIMESTAMP WITH TIME ZONE NOT NULL,
  end_at TIMESTAMP WITH TIME ZONE,
  all_day BOOLEAN DEFAULT FALSE,
  location TEXT,
  visibility TEXT DEFAULT 'family' CHECK (visibility IN ('family', 'subgroup', 'private')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert some test data
INSERT INTO public.families (name) VALUES ('The Johnson Family');

INSERT INTO public.users (name, email, role) VALUES 
('John Doe', 'john@family.com', 'Family Admin'),
('Sarah Johnson', 'sarah@family.com', 'Member'),
('Mike Johnson', 'mike@family.com', 'Member');

-- Add users to family
INSERT INTO public.family_members (family_id, user_id, role) 
SELECT f.id, u.id, u.role 
FROM public.families f, public.users u 
WHERE f.name = 'The Johnson Family';
