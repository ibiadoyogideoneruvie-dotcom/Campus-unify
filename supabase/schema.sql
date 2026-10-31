-- =========================================================================
-- CampusUnify - Delta State Student Social Ecosystem
-- Full Supabase PostgreSQL Schema & Security Policies (30 Tables)
-- =========================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Clean existing schema if necessary (controlled via migrations in prod)
-- 1. INSTITUTIONS TABLE
CREATE TABLE IF NOT EXISTS public.institutions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    abbreviation VARCHAR(20) NOT NULL UNIQUE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('Federal University', 'State University', 'Private University', 'Polytechnic', 'College of Education', 'Specialized Institute')),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL DEFAULT 'Delta State',
    campus_locations TEXT[] DEFAULT ARRAY['Main Campus'],
    logo_url TEXT,
    website_url TEXT,
    verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. DEPARTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    institution_id UUID REFERENCES public.institutions(id) ON DELETE CASCADE,
    faculty_name VARCHAR(150) NOT NULL,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(20),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(institution_id, faculty_name, name)
);

-- 3. PROFILES TABLE (Core Student Identity)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone VARCHAR(30),
    state VARCHAR(50) DEFAULT 'Delta State',
    institution_id UUID REFERENCES public.institutions(id) ON DELETE SET NULL,
    faculty VARCHAR(150),
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    academic_level VARCHAR(30) CHECK (academic_level IN ('100L', '200L', '300L', '400L', '500L', '600L', 'ND1', 'ND2', 'HND1', 'HND2', 'Postgraduate', 'Aspirant', 'Alumni')),
    admission_status VARCHAR(30) NOT NULL CHECK (admission_status IN ('Aspirant', 'Newly Admitted', 'Returning Student', 'Final-Year Student', 'Graduate')),
    avatar_url TEXT DEFAULT '',
    cover_url TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    role VARCHAR(30) DEFAULT 'Student' CHECK (role IN ('Student', 'Instructor', 'Moderator', 'Administrator', 'Super Admin')),
    is_verified BOOLEAN DEFAULT FALSE,
    points INTEGER DEFAULT 50,
    privacy_settings JSONB DEFAULT '{"show_phone": false, "show_email": false, "public_profile": true, "allow_dms": true}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. USER INTERESTS
CREATE TABLE IF NOT EXISTS public.user_interests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    interest_tag VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, interest_tag)
);

-- 5. POSTS TABLE
CREATE TABLE IF NOT EXISTS public.posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    target_institution_id UUID REFERENCES public.institutions(id) ON DELETE SET NULL,
    target_department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    feed_category VARCHAR(50) DEFAULT 'General',
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    saves_count INTEGER DEFAULT 0,
    is_pinned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. POST MEDIA
CREATE TABLE IF NOT EXISTS public.post_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
    media_type VARCHAR(20) CHECK (media_type IN ('image', 'video', 'document')),
    url TEXT NOT NULL,
    thumbnail_url TEXT,
    file_size INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. COMMENTS TABLE
CREATE TABLE IF NOT EXISTS public.comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. LIKES TABLE (Polymorphic: post or comment)
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
    comment_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT like_target_check CHECK (
        (post_id IS NOT NULL AND comment_id IS NULL) OR
        (post_id IS NULL AND comment_id IS NOT NULL)
    ),
    UNIQUE(user_id, post_id),
    UNIQUE(user_id, comment_id)
);

-- 9. FOLLOWS TABLE
CREATE TABLE IF NOT EXISTS public.follows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    follower_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    following_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(follower_id, following_id),
    CONSTRAINT cannot_follow_self CHECK (follower_id != following_id)
);

-- 10. BOOKMARKS TABLE
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, post_id)
);

-- 11. CONVERSATIONS TABLE
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150),
    is_group BOOLEAN DEFAULT FALSE,
    avatar_url TEXT,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    last_message_snippet TEXT DEFAULT '',
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. CONVERSATION MEMBERS TABLE
CREATE TABLE IF NOT EXISTS public.conversation_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('admin', 'member')),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    last_read_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(conversation_id, user_id)
);

-- 13. MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    reply_to_id UUID REFERENCES public.messages(id) ON DELETE SET NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. MESSAGE ATTACHMENTS TABLE
CREATE TABLE IF NOT EXISTS public.message_attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id UUID REFERENCES public.messages(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    file_type VARCHAR(50),
    file_name TEXT,
    file_size INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    actor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('follow', 'like', 'comment', 'reply', 'message', 'achievement', 'announcement', 'marketplace', 'game_challenge')),
    entity_id UUID,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. PRODUCT CATEGORIES
CREATE TABLE IF NOT EXISTS public.product_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    icon VARCHAR(50) DEFAULT 'Package',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. PRODUCTS TABLE (Marketplace)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    price_naira NUMERIC(12, 2) NOT NULL CHECK (price_naira >= 0),
    category_id UUID REFERENCES public.product_categories(id) ON DELETE SET NULL,
    images TEXT[] DEFAULT ARRAY[]::TEXT[],
    condition VARCHAR(50) DEFAULT 'Used - Like New' CHECK (condition IN ('Brand New', 'Used - Like New', 'Used - Good', 'Refurbished')),
    location_campus VARCHAR(150) NOT NULL,
    institution_id UUID REFERENCES public.institutions(id) ON DELETE SET NULL,
    contact_phone VARCHAR(30),
    is_available BOOLEAN DEFAULT TRUE,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. MARKETPLACE FAVOURITES
CREATE TABLE IF NOT EXISTS public.marketplace_favourites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, product_id)
);

-- 19. GAMES TABLE
CREATE TABLE IF NOT EXISTS public.games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    icon VARCHAR(50) DEFAULT 'Gamepad2',
    min_players INTEGER DEFAULT 1,
    max_score INTEGER DEFAULT 1000,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. GAME SESSIONS
CREATE TABLE IF NOT EXISTS public.game_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    game_id UUID REFERENCES public.games(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    score INTEGER NOT NULL DEFAULT 0,
    duration_seconds INTEGER DEFAULT 0,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- 21. GAME SCORES
CREATE TABLE IF NOT EXISTS public.game_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    game_id UUID REFERENCES public.games(id) ON DELETE CASCADE,
    high_score INTEGER NOT NULL DEFAULT 0,
    total_games_played INTEGER DEFAULT 1,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, game_id)
);

-- 22. LEADERBOARD TABLE
CREATE TABLE IF NOT EXISTS public.leaderboard (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    institution_id UUID REFERENCES public.institutions(id) ON DELETE SET NULL,
    period VARCHAR(20) NOT NULL CHECK (period IN ('daily', 'weekly', 'monthly', 'all_time')),
    points_social INTEGER DEFAULT 0,
    points_gaming INTEGER DEFAULT 0,
    points_learning INTEGER DEFAULT 0,
    total_points INTEGER GENERATED ALWAYS AS (points_social + points_gaming + points_learning) STORED,
    rank INTEGER,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, period)
);

-- 23. COURSES TABLE (Learning Centre)
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    instructor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    category VARCHAR(100) NOT NULL,
    thumbnail_url TEXT,
    difficulty VARCHAR(30) DEFAULT 'Beginner' CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced', 'All Levels')),
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 24. LESSONS TABLE
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    content_markdown TEXT NOT NULL,
    video_url TEXT,
    order_index INTEGER DEFAULT 1,
    duration_minutes INTEGER DEFAULT 15,
    resources JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 25. COURSE ENROLLMENTS TABLE
CREATE TABLE IF NOT EXISTS public.course_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage BETWEEN 0 AND 100),
    is_completed BOOLEAN DEFAULT FALSE,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    UNIQUE(user_id, course_id)
);

-- 26. TUTORIALS TABLE (Articles & Guides)
CREATE TABLE IF NOT EXISTS public.tutorials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    body TEXT NOT NULL,
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    downloadable_url TEXT,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 27. SCHOOL ANNOUNCEMENTS TABLE (Information Centre)
CREATE TABLE IF NOT EXISTS public.school_announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    institution_id UUID REFERENCES public.institutions(id) ON DELETE CASCADE,
    target_audience VARCHAR(50) NOT NULL CHECK (target_audience IN ('Aspirant', 'Newly Admitted', 'Returning Student', 'Final-Year Student', 'All Students')),
    title VARCHAR(250) NOT NULL,
    body TEXT NOT NULL,
    is_official BOOLEAN DEFAULT TRUE,
    source_link TEXT,
    verified_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 28. REPORTS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    target_type VARCHAR(30) NOT NULL CHECK (target_type IN ('post', 'comment', 'message', 'product', 'profile')),
    target_id UUID NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
    reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    resolution_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 29. USER BLOCKS TABLE
CREATE TABLE IF NOT EXISTS public.user_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blocker_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    blocked_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(blocker_id, blocked_id),
    CONSTRAINT cannot_block_self CHECK (blocker_id != blocked_id)
);

-- 30. USER BADGES TABLE
CREATE TABLE IF NOT EXISTS public.user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    badge_slug VARCHAR(50) NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50) DEFAULT 'Award',
    category VARCHAR(50) DEFAULT 'Achievement',
    awarded_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, badge_slug)
);

-- =========================================================================
-- SEED DATA: DELTA STATE INSTITUTIONS & CATEGORIES
-- =========================================================================

INSERT INTO public.institutions (name, abbreviation, type, city, campus_locations) VALUES
('Delta State University, Abraka', 'DELSU', 'State University', 'Abraka', ARRAY['Abraka Main Campus', 'Oleh Campus']),
('Federal University of Petroleum Resources, Effurun', 'FUPRE', 'Federal University', 'Effurun', ARRAY['Effurun Main Campus']),
('Dennis Osadebay University, Asaba', 'DOU', 'State University', 'Asaba', ARRAY['Anwai-Asaba Campus']),
('Delta State University of Science and Technology, Ozoro', 'DSUST', 'State University', 'Ozoro', ARRAY['Ozoro Main Campus']),
('University of Delta, Agbor', 'UNIDEL', 'State University', 'Agbor', ARRAY['Agbor Main Campus', 'Owa-Alero Campus']),
('Delta State Polytechnic, Otefe-Oghara', 'DESPO', 'Polytechnic', 'Oghara', ARRAY['Otefe-Oghara Campus']),
('Delta State Polytechnic, Ogwashi-Uku', 'DSPG', 'Polytechnic', 'Ogwashi-Uku', ARRAY['Ogwashi-Uku Main Campus']),
('College of Education, Warri', 'COE Warri', 'College of Education', 'Warri', ARRAY['Warri Main Campus']),
('College of Physical Education, Mosogar', 'COPEM', 'College of Education', 'Mosogar', ARRAY['Mosogar Campus']),
('Petroleum Training Institute, Effurun', 'PTI', 'Specialized Institute', 'Effurun', ARRAY['Effurun Campus']),
('Western Delta University, Oghara', 'WDU', 'Private University', 'Oghara', ARRAY['Oghara Campus']),
('Admiralty University of Nigeria, Ibusa', 'ADUN', 'Private University', 'Ibusa', ARRAY['Ibusa Campus']),
('Novena University, Ogume', 'NOVENA', 'Private University', 'Ogume', ARRAY['Ogume Main Campus']),
('Edwin Clark University, Kiagbodo', 'ECU', 'Private University', 'Kiagbodo', ARRAY['Kiagbodo Campus']),
('Delta State College of Health Technology, Ofuoma', 'COHTECH', 'Specialized Institute', 'Ofuoma-Ughelli', ARRAY['Ofuoma Campus'])
ON CONFLICT (abbreviation) DO NOTHING;

-- Seed Marketplace Product Categories
INSERT INTO public.product_categories (name, slug, icon) VALUES
('Phones and Gadgets', 'phones-gadgets', 'Smartphone'),
('Laptops and Computers', 'laptops-computers', 'Laptop'),
('Fashion & Clothing', 'fashion', 'Shirt'),
('Shoes and Bags', 'shoes-bags', 'ShoppingBag'),
('Books and Study Materials', 'books-study', 'BookOpen'),
('Electronics & Appliances', 'electronics', 'Tv'),
('Campus Accommodation', 'accommodation', 'Home'),
('Food and Provisions', 'food-provisions', 'Utensils'),
('Student Services & Freelancing', 'student-services', 'Briefcase'),
('Sports and Fitness', 'sports-fitness', 'Dumbbell')
ON CONFLICT (slug) DO NOTHING;

-- Seed Games
INSERT INTO public.games (title, slug, description, category, icon, min_players, max_score) VALUES
('General Knowledge Trivia', 'trivia', 'Test your knowledge across Nigerian history, Delta State facts, science, and pop culture.', 'Trivia', 'HelpCircle', 1, 1000),
('Word Challenge (Campus Anagrams)', 'word-challenge', 'Unscramble words and test your vocabulary speed in this fast-paced word game.', 'Puzzle', 'SpellCheck', 1, 1000),
('Mathematics Challenge', 'math-challenge', 'Solve mental math problems against the clock to earn ranking points.', 'Brain', 'Calculator', 1, 1000)
ON CONFLICT (slug) DO NOTHING;

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- Profiles: Public read, owner update
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Posts: Public read, authenticated insert, owner update/delete
CREATE POLICY "Posts viewable by everyone" ON public.posts FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create posts" ON public.posts FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authors can update own posts" ON public.posts FOR UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Authors can delete own posts" ON public.posts FOR DELETE USING (auth.uid() = author_id);

-- Messages: Only participants can read messages
CREATE POLICY "Members can view conversation messages" ON public.messages FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.conversation_members
        WHERE conversation_members.conversation_id = messages.conversation_id
        AND conversation_members.user_id = auth.uid()
    )
);

CREATE POLICY "Members can insert messages" ON public.messages FOR INSERT
WITH CHECK (
    auth.uid() = sender_id AND
    EXISTS (
        SELECT 1 FROM public.conversation_members
        WHERE conversation_members.conversation_id = messages.conversation_id
        AND conversation_members.user_id = auth.uid()
    )
);

-- Products: Everyone can view available products, authenticated can list, seller can update/delete
CREATE POLICY "Products viewable by everyone" ON public.products FOR SELECT USING (true);
CREATE POLICY "Authenticated users can list products" ON public.products FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Sellers can update own products" ON public.products FOR UPDATE USING (auth.uid() = seller_id);
CREATE POLICY "Sellers can delete own products" ON public.products FOR DELETE USING (auth.uid() = seller_id);
