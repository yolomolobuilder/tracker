-- ============================================
-- SUPABASE SCHEMA FOR GLASS TRACKER
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Enums
DO $$ BEGIN
  CREATE TYPE media_type AS ENUM ('movie', 'series', 'book', 'manga', 'recipe', 'custom');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE item_status AS ENUM ('backlog', 'in_progress', 'completed', 'dropped', 'paused');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE credit_role AS ENUM ('director', 'actor', 'writer', 'producer', 'creator');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE person_source AS ENUM ('external', 'local');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 1. Media Items Table
CREATE TABLE IF NOT EXISTS media_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type media_type NOT NULL,
  title TEXT NOT NULL,
  original_title TEXT,
  release_year INTEGER,
  runtime INTEGER,
  poster_path TEXT,
  backdrop_path TEXT,
  overview TEXT,
  genres TEXT[],
  certification TEXT,
  metadata JSONB DEFAULT '{}',
  external_ids JSONB DEFAULT '{}',
  palette JSONB DEFAULT '{}',
  fetched_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Persons Table
CREATE TABLE IF NOT EXISTS persons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  profile_path TEXT,
  bio TEXT,
  origin TEXT,
  birth_date DATE,
  death_date DATE,
  source person_source DEFAULT 'local',
  external_ids JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Credits Table
CREATE TABLE IF NOT EXISTS credits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  media_id UUID REFERENCES media_items(id) ON DELETE CASCADE NOT NULL,
  person_id UUID REFERENCES persons(id) ON DELETE CASCADE NOT NULL,
  role credit_role NOT NULL,
  character TEXT,
  sort_order INTEGER DEFAULT 0
);

-- 4. User Items Table
CREATE TABLE IF NOT EXISTS user_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  media_id UUID REFERENCES media_items(id) ON DELETE CASCADE NOT NULL,
  status item_status DEFAULT 'backlog',
  rating DOUBLE PRECISION,
  notes TEXT,
  favorite BOOLEAN DEFAULT FALSE,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  rewatch_count INTEGER DEFAULT 0,
  custom_fields JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, media_id)
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS media_type_idx ON media_items(type);
CREATE INDEX IF NOT EXISTS media_title_idx ON media_items(title);
CREATE INDEX IF NOT EXISTS person_name_idx ON persons(name);
CREATE INDEX IF NOT EXISTS credit_media_idx ON credits(media_id);
CREATE INDEX IF NOT EXISTS credit_person_idx ON credits(person_id);
CREATE INDEX IF NOT EXISTS user_items_user_idx ON user_items(user_id);
CREATE UNIQUE INDEX IF NOT EXISTS user_media_unique_idx ON user_items(user_id, media_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE user_items ENABLE ROW LEVEL SECURITY;

-- Users can only see their own items
CREATE POLICY "Users can view own items"
  ON user_items
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own items
CREATE POLICY "Users can insert own items"
  ON user_items
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own items
CREATE POLICY "Users can update own items"
  ON user_items
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own items
CREATE POLICY "Users can delete own items"
  ON user_items
  FOR DELETE
  USING (auth.uid() = user_id);

-- Media items and persons are public (read-only)
ALTER TABLE media_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Media items are public"
  ON media_items
  FOR SELECT
  TO authenticated
  USING (true);

ALTER TABLE persons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Persons are public"
  ON persons
  FOR SELECT
  TO authenticated
  USING (true);

ALTER TABLE credits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Credits are public"
  ON credits
  FOR SELECT
  TO authenticated
  USING (true);
