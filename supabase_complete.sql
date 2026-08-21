-- Cinephile Movie Platform - Complete Supabase Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin table
CREATE TABLE public.admin (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Carousel table (admin controlled)
CREATE TABLE public.carousel (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    movie_name TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Edits table (user submissions + admin moderation)
CREATE TABLE public.edits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    video_url TEXT NOT NULL,
    editor_name TEXT NOT NULL,
    movie_name TEXT,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Top Movies table (user submissions + admin moderation)
CREATE TABLE public.top_movies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    why_top TEXT,
    user_name TEXT NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT FALSE,
    week_number INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Underrated Movies table (user submissions + admin moderation)
CREATE TABLE public.underrated_movies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    why_underrated TEXT,
    user_name TEXT NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table (user submissions + admin moderation)
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    movie_name TEXT NOT NULL,
    review_text TEXT NOT NULL,
    why_good_bad TEXT,
    image_url TEXT,
    user_name TEXT NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Debates table (admin controlled)
CREATE TABLE public.debates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    movie1_title TEXT NOT NULL,
    movie1_image TEXT NOT NULL,
    movie2_title TEXT NOT NULL,
    movie2_image TEXT NOT NULL,
    debate_topic TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Debate Comments table
CREATE TABLE public.debate_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    debate_id UUID REFERENCES public.debates(id) ON DELETE CASCADE,
    comment_text TEXT NOT NULL,
    user_name TEXT NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    is_visible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Journeys table (admin controlled)
CREATE TABLE public.journeys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category TEXT NOT NULL CHECK (category IN ('actor', 'actress', 'director')),
    title TEXT NOT NULL,
    description TEXT,
    person_name TEXT NOT NULL,
    image_url TEXT NOT NULL,
    timeline_data JSONB DEFAULT '[]',
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blogs table (admin controlled)
CREATE TABLE public.blogs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    content TEXT NOT NULL,
    author_name TEXT,
    published_date DATE,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Newsletter table (admin controlled)
CREATE TABLE public.newsletter (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Storage Buckets for images and videos
-- Run these in Supabase Dashboard > Storage
-- Bucket: images
-- Bucket: videos

-- Create indexes for better query performance
CREATE INDEX idx_edits_published ON public.edits(is_published, created_at DESC);
CREATE INDEX idx_top_movies_published ON public.top_movies(is_published, created_at DESC);
CREATE INDEX idx_underrated_movies_published ON public.underrated_movies(is_published, created_at DESC);
CREATE INDEX idx_reviews_published ON public.reviews(is_published, created_at DESC);
CREATE INDEX idx_journeys_category ON public.journeys(category, order_index);
CREATE INDEX idx_debate_comments_debate ON public.debate_comments(debate_id, created_at DESC);
CREATE INDEX idx_carousel_active ON public.carousel(is_active, order_index);
CREATE INDEX idx_blogs_published ON public.blogs(is_published, created_at DESC);

-- Row Level Security (RLS) Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carousel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.edits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.top_movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.underrated_movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.debates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.debate_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journeys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Admin policies
CREATE POLICY "Anyone can view admin status" ON public.admin
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage admin table" ON public.admin
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Carousel policies (admin controlled)
CREATE POLICY "Anyone can view active carousel" ON public.carousel
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage carousel" ON public.carousel
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Edits policies
CREATE POLICY "Anyone can view published edits" ON public.edits
    FOR SELECT USING (is_published = true);

CREATE POLICY "Users can view their own edits" ON public.edits
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all edits" ON public.edits
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Authenticated users can create edits" ON public.edits
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage edits" ON public.edits
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Users can delete their own edits" ON public.edits
    FOR DELETE USING (user_id = auth.uid());

-- Top Movies policies
CREATE POLICY "Anyone can view published top movies" ON public.top_movies
    FOR SELECT USING (is_published = true);

CREATE POLICY "Users can view their own top movies" ON public.top_movies
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all top movies" ON public.top_movies
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Authenticated users can create top movies" ON public.top_movies
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage top movies" ON public.top_movies
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Underrated Movies policies
CREATE POLICY "Anyone can view published underrated movies" ON public.underrated_movies
    FOR SELECT USING (is_published = true);

CREATE POLICY "Users can view their own underrated movies" ON public.underrated_movies
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all underrated movies" ON public.underrated_movies
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Authenticated users can create underrated movies" ON public.underrated_movies
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage underrated movies" ON public.underrated_movies
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Reviews policies
CREATE POLICY "Anyone can view published reviews" ON public.reviews
    FOR SELECT USING (is_published = true);

CREATE POLICY "Users can view their own reviews" ON public.reviews
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all reviews" ON public.reviews
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Authenticated users can create reviews" ON public.reviews
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage reviews" ON public.reviews
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Debates policies
CREATE POLICY "Anyone can view active debates" ON public.debates
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can view all debates" ON public.debates
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Debate Comments policies
CREATE POLICY "Anyone can view visible comments" ON public.debate_comments
    FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can view all comments" ON public.debate_comments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Authenticated users can create comments" ON public.debate_comments
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own comments" ON public.debate_comments
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Admins can manage comments" ON public.debate_comments
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

CREATE POLICY "Admins can delete comments" ON public.debate_comments
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Journeys policies (admin controlled)
CREATE POLICY "Anyone can view journeys" ON public.journeys
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage journeys" ON public.journeys
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Blogs policies (admin controlled)
CREATE POLICY "Anyone can view published blogs" ON public.blogs
    FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can view all blogs" ON public.blogs
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Newsletter policies (admin controlled)
CREATE POLICY "Anyone can view active newsletter" ON public.newsletter
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage newsletter" ON public.newsletter
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'full_name',
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_carousel_updated_at BEFORE UPDATE ON public.carousel
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to get paginated results
CREATE OR REPLACE FUNCTION public.get_paginated_data(
    table_name TEXT,
    page INTEGER DEFAULT 1,
    per_page INTEGER DEFAULT 12,
    where_clause TEXT DEFAULT NULL
)
RETURNS TABLE (
    data JSONB,
    total_count BIGINT,
    total_pages INTEGER
) AS $$
DECLARE
    query TEXT;
    count_query TEXT;
    offset_val INTEGER;
BEGIN
    offset_val := (page - 1) * per_page;
    
    query := format('SELECT * FROM %s', table_name);
    
    IF where_clause IS NOT NULL THEN
        query := query || ' WHERE ' || where_clause;
    END IF;
    
    query := query || format(' ORDER BY created_at DESC LIMIT %s OFFSET %s', per_page, offset_val);
    
    count_query := format('SELECT COUNT(*) FROM %s', table_name);
    
    IF where_clause IS NOT NULL THEN
        count_query := count_query || ' WHERE ' || where_clause;
    END IF;
    
    RETURN QUERY EXECUTE format('
        (
            SELECT COALESCE(jsonb_agg(row_to_json(t)), ''[]''::jsonb) 
            FROM (%s) t
        ),
        (%s),
        CEIL((%s)::numeric / %s)
    ', query, count_query, count_query, per_page);
    
    RETURN;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;                                  






-- Sample Data for Cinephile Movie Platform
-- Run this after creating the schema

-- Insert Sample Carousel Data
INSERT INTO public.carousel (title, description, image_url, movie_name, order_index, is_active) VALUES
('The Godfather', 'A masterpiece of cinema', 'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', 'The Godfather', 1, true),
('The Dark Knight', 'The Dark Knight Rises', 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg', 'The Dark Knight', 2, true),
('Inception', 'Your mind is the scene of the crime', 'https://image.tmdb.org/t/p/original/9gk7admal4zl67YRxIo2AO08qX8.jpg', 'Inception', 3, true),
('Pulp Fiction', 'You wont know the facts until youve seen the fiction', 'https://image.tmdb.org/t/p/original/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', 'Pulp Fiction', 4, true),
('Interstellar', 'Mankind was born on Earth. It was never meant to die here.', 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', 'Interstellar', 5, true);

-- Insert Sample Edits Data
INSERT INTO public.edits (title, description, video_url, editor_name, movie_name, is_published) VALUES
('Epic Marvel Montage', 'A compilation of the best moments from the MCU', 'https://www.youtube.com/embed/d96djJvdrzU', 'John Smith', 'Avengers: Endgame', true),
('Christopher Nolan Visuals', 'Stunning visual effects from Nolan films', 'https://www.youtube.com/embed/KPLWWIOCOOQ', 'Jane Doe', 'Inception', true),
('Horror Movie Scares', 'The most terrifying moments in horror cinema', 'https://www.youtube.com/embed/Zn0kx8P525w', 'Mike Johnson', 'The Conjuring', true),
('Comedy Gold Collection', 'Funniest scenes from classic comedies', 'https://www.youtube.com/embed/v38LGXL0W5I', 'Sarah Wilson', 'Superbad', false),
('Action Sequence Edit', 'Intense action choreography compilation', 'https://www.youtube.com/embed/b4jNcpQ0MBQ', 'Tom Brown', 'John Wick', false);

-- Insert Sample Top Movies Data
INSERT INTO public.top_movies (title, description, image_url, why_top, user_name, week_number, is_published) VALUES
('Oppenheimer', 'Christopher Nolan''s biographical drama about J. Robert Oppenheimer', 'https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', 'Masterful storytelling and stunning performances', 'CinemaLover23', 1, true),
('Barbie', 'Greta Gerwig''s take on the iconic doll', 'https://image.tmdb.org/t/p/original/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', 'Clever satire and visual brilliance', 'MovieBuff99', 1, true),
('Spider-Man: Across the Spider-Verse', 'Animated superhero masterpiece', 'https://image.tmdb.org/t/p/original/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', 'Groundbreaking animation and emotional depth', 'WebHead', 1, true),
('Poor Things', 'Yorgos Lanthimos''s surreal comedy-drama', 'https://image.tmdb.org/t/p/original/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', 'Bold storytelling and incredible performances', 'ArtHouseFan', 2, true),
('The Holdovers', 'Paul Giamatti leads this heartfelt comedy', 'https://image.tmdb.org/t/p/original/VHSzNBTwxV8vh7wylo7O9CLdac.jpg', 'Perfect blend of humor and heart', 'IndieFilmLover', 2, false);

-- Insert Sample Underrated Movies Data
INSERT INTO public.underrated_movies (title, description, image_url, why_underrated, user_name, is_published) VALUES
('Coherence', 'Mind-bending sci-fi thriller about parallel realities', 'https://image.tmdb.org/t/p/original/jpYkd9VWZJ8rO1hWpZzI9HpHpMp.jpg', 'Brilliant low-budget masterpiece that flew under the radar', 'SciFiNerd', true),
('The Hunt', 'Intense Danish drama about a false accusation', 'https://image.tmdb.org/t/p/original/78GJjqilFkXO5XvLJND9Xfl5EUt.jpg', 'Mads Mikkelsen''s performance is Oscar-worthy but overlooked', 'ForeignFilmFan', true),
('Under the Skin', 'Haunting sci-fi starring Scarlett Johansson', 'https://image.tmdb.org/t/p/original/e81tnMzj7FzEOAoIKafbrkrVniW.jpg', 'A visual and auditory experience unlike any other', 'AvantGardeCinema', true),
('A Ghost Story', 'Meditative exploration of grief and time', 'https://image.tmdb.org/t/p/original/mOOnOUC86J0P3m7LxdQTq5e3Us.jpg', 'Profound and poetic but too experimental for mainstream', 'DeepCinema', false),
('The Invitation', 'Tense dinner party thriller', 'https://image.tmdb.org/t/p/original/tLEQdpqmsX7SBUIla0mZvxdKa6h.jpg', 'Masterful tension building with minimal budget', 'ThrillerExpert', false);

-- Insert Sample Reviews Data
INSERT INTO public.reviews (movie_name, review_text, why_good_bad, image_url, user_name, is_published) VALUES
('Parasite', 'A perfect film that masterfully blends comedy, thriller, and social commentary', 'Good', 'https://image.tmdb.org/t/p/original/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', 'CriticPro', true),
('Joker', 'Joaquin Phoenix delivers a haunting performance that defines the character', 'Good', 'https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', 'DarkKnightFan', true),
('Cats', 'A visual disaster that fails to understand what made the musical special', 'Bad', 'https://image.tmdb.org/t/p/original/kAkg1Ake4XaYUA8pZcPRQ7az2pi.jpg', 'MusicalHater', true),
('The Irishman', 'Overly long and self-indulgent, despite great performances', 'Bad', 'https://image.tmdb.org/t/p/original/mIqYHTl09W8LlPjZ6l5zK9T7Nhx.jpg', 'PatienceTester', false),
('1917', 'Technical marvel with immersive one-shot cinematography', 'Good', 'https://image.tmdb.org/t/p/original/iZf0KyrE25b1tVq86iMaF81O1pR.jpg', 'WarFilmBuff', false);

-- Insert Sample Debates Data
INSERT INTO public.debates (movie1_title, movie1_image, movie2_title, movie2_image, debate_topic, is_active) VALUES
('The Dark Knight', 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg', 'Joker', 'https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', 'Which is the better Batman universe movie?', true),
('Pulp Fiction', 'https://image.tmdb.org/t/p/original/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', 'Reservoir Dogs', 'https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg', 'Which is Tarantino''s best directorial debut?', true),
('Inception', 'https://image.tmdb.org/t/p/original/9gk7admal4zl67YRxIo2AO08qX8.jpg', 'Memento', 'https://image.tmdb.org/t/p/original/s5EjQKxvYNDt1wJ6fpWnFj8GQYC.jpg', 'Nolan''s mind-benders: Which is superior?', false);

-- Insert Sample Debate Comments Data
INSERT INTO public.debate_comments (debate_id, comment_text, user_name, is_visible) VALUES
((SELECT id FROM public.debates WHERE movie1_title = 'The Dark Knight' LIMIT 1), 'The Dark Knight has better pacing and a more compelling villain', 'BatmanFan42', true),
((SELECT id FROM public.debates WHERE movie1_title = 'The Dark Knight' LIMIT 1), 'Joker goes deeper into character psychology', 'PhoenixLover', true),
((SELECT id FROM public.debates WHERE movie1_title = 'The Dark Knight' LIMIT 1), 'Heath Ledger''s Joker is untouchable', 'LedgerFan', true),
((SELECT id FROM public.debates WHERE movie1_title = 'Pulp Fiction' LIMIT 1), 'Pulp Fiction revolutionized cinema', 'QTMaster', true),
((SELECT id FROM public.debates WHERE movie1_title = 'Pulp Fiction' LIMIT 1), 'Reservoir Dogs is tighter and more focused', 'IndieLover', true),
((SELECT id FROM public.debates WHERE movie1_title = 'Pulp Fiction' LIMIT 1), 'Both are masterpieces but Pulp Fiction has better dialogue', 'DialogueKing', false);

-- Insert Sample Journeys Data
INSERT INTO public.journeys (category, title, description, person_name, image_url, timeline_data, order_index) VALUES
('actor', 'Tom Hanks Journey', 'From sitcom star to Hollywood legend', 'Tom Hanks', 'https://image.tmdb.org/t/p/original/xJpWasbqG7ixYKQkAoHwBKHjg.jpg', 
'[{"year": 1984, "title": "Splash", "description": "Breakthrough role"}, {"year": 1994, "title": "Forrest Gump", "description": "Academy Award win"}, {"year": 1999, "title": "Toy Story", "description": "Voice acting debut"}, {"year": 2001, "title": "Cast Away", "description": "One-man show performance"}]', 1),

('actor', 'Leonardo DiCaprio Journey', 'From child star to Oscar winner', 'Leonardo DiCaprio', 'https://image.tmdb.org/t/p/original/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg',
'[{"year": 1993, "title": "What''s Eating Gilbert Grape", "description": "First Oscar nomination"}, {"year": 1997, "title": "Titanic", "description": "Global superstardom"}, {"year": 2015, "title": "The Revenant", "description": "Academy Award win"}, {"year": 2019, "title": "Once Upon a Time in Hollywood", "description": "Career-defining collaboration"}]', 2),

('actress', 'Meryl Streep Journey', 'The most nominated actor in Academy history', 'Meryl Streep', 'https://image.tmdb.org/t/p/original/q9x50Z4S0mZbbBXTGJ5ZHrklA.jpg',
'[{"year": 1978, "title": "The Deer Hunter", "description": "First Oscar nomination"}, {"year": 1982, "title": "Sophie''s Choice", "description": "First Academy Award win"}, {"year": 2011, "title": "The Iron Lady", "description": "Second Academy Award win"}, {"year": 2018, "title": "Mamma Mia! Here We Go Again", "description": "Musical comeback"}]', 1),

('actress', 'Viola Davis Journey', 'From stage to screen powerhouse', 'Viola Davis', 'https://image.tmdb.org/t/p/original/yE1PWma1MxSeVvO7l70fOQyADf.jpg',
'[{"year": 2008, "title": "Doubt", "description": "Breakthrough film role"}, {"year": 2011, "title": "The Help", "description": "Academy Award nomination"}, {"year": 2016, "title": "Fences", "description": "Academy Award win"}, {"year": 2020, "title": "Ma Rainey''s Black Bottom", "description": "Career-best performance"}]', 2),

('director', 'Christopher Nolan Journey', 'Master of complex narratives', 'Christopher Nolan', 'https://image.tmdb.org/t/p/original/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg',
'[{"year": 2000, "title": "Memento", "description": "Indie breakthrough"}, {"year": 2005, "title": "Batman Begins", "description": "Blockbuster franchise"}, {"year": 2010, "title": "Inception", "description": "Original sci-fi epic"}, {"year": 2020, "title": "Tenet", "description": "Time-bending spectacle"}]', 1),

('director', 'Greta Gerwig Journey', 'Voice of modern cinema', 'Greta Gerwig', 'https://image.tmdb.org/t/p/original/nKIgq6NGf1uB9m8tOJPjMsKZhMr.jpg',
'[{"year": 2017, "title": "Lady Bird", "description": "Directorial debut"}, {"year": 2019, "title": "Little Women", "description": "Classic adaptation"}, {"year": 2023, "title": "Barbie", "description": "Box office phenomenon"}]', 2);

-- Insert Sample Blogs Data
INSERT INTO public.blogs (title, description, image_url, content, author_name, published_date, is_published) VALUES
('The Evolution of Superhero Movies', 'From serials to billion-dollar franchises', 'https://image.tmdb.org/t/p/original/e1mjopzAS2KNsvpbpahQ1a6SkSn.jpg', 
'Superhero movies have come a long way since the early days of cinema. From the serials of the 1940s to the Marvel Cinematic Universe''s dominance today, the genre has evolved dramatically...', 'Cinephile Editor', '2024-01-15', true),

('Why Practical Effects Still Matter', 'The art of creating magic without CGI', 'https://image.tmdb.org/t/p/original/pJeHrfCQHL9CjTpf7JhqHEEFGxX.jpg',
'In an age dominated by computer-generated imagery, practical effects continue to hold a special place in cinema history...', 'FilmCraft', '2024-01-10', true),

('The Rise of International Cinema', 'How global stories are conquering Hollywood', 'https://image.tmdb.org/t/p/original/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
'Films from South Korea, India, and beyond are finding unprecedented success worldwide...', 'WorldCinema', '2024-01-05', false);

-- Insert Sample Newsletter Data
INSERT INTO public.newsletter (title, description, image_url, is_active) VALUES
('Weekly Movie Recommendations', 'Get our top picks delivered to your inbox', 'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', true),
('Behind the Scenes', 'Exclusive content about your favorite films', 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg', true);

-- Insert Sample Admin User (you'll need to create this user through Supabase Auth first)
-- After creating the user in Supabase Auth, replace 'user_uuid_here' with the actual UUID
-- INSERT INTO public.admin (user_id, email, full_name) VALUES
-- ('user_uuid_here', 'admin@cinephile.com', 'Cinephile Admin');

-- Update a sample user to be admin for testing (replace with actual user UUID)
-- UPDATE public.users SET is_admin = true WHERE email = 'your-email@example.com';





-- Allow authenticated users to upload images & videos
create policy "Authenticated uploads"
on storage.objects
for insert
to authenticated
with check (bucket_id IN ('images', 'videos'));

-- Allow public read access
create policy "Public read access"
on storage.objects
for select
to public
using (bucket_id IN ('images', 'videos'));

