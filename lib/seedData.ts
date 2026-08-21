export interface CarouselSeed {
  id: string
  title: string
  description: string
  image_url: string
  movie_name: string
  order_index: number
  is_active: boolean
  created_at: string
}

export interface TopMovieSeed {
  id: string
  title: string
  description: string
  image_url: string
  backdrop_url: string
  why_top: string
  genre: string
  rating: number
  release_year: number
  director: string
  runtime: string
  user_name: string
  is_published: boolean
  created_at: string
}

export interface UnderratedMovieSeed {
  id: string
  title: string
  description: string
  image_url: string
  backdrop_url: string
  why_underrated: string
  genre: string
  rating: number
  release_year: number
  director: string
  runtime: string
  user_name: string
  is_published: boolean
  created_at: string
}

export interface EditSeed {
  id: string
  title: string
  description: string
  video_url: string
  youtube_id: string
  thumbnail_url: string
  editor_name: string
  movie_name: string
  duration: string
  is_published: boolean
  created_at: string
}

export interface DebateSeed {
  id: string
  movie1_title: string
  movie1_image: string
  movie1_votes: number
  movie2_title: string
  movie2_image: string
  movie2_votes: number
  debate_topic: string
  is_active: boolean
  created_at: string
}

export interface DebateCommentSeed {
  id: string
  debate_id: string
  comment_text: string
  user_name: string
  likes: number
  is_visible: boolean
  created_at: string
}

export interface ReviewSeed {
  id: string
  movie_name: string
  review_text: string
  why_good_bad: string
  image_url: string
  rating: number
  user_name: string
  is_published: boolean
  created_at: string
}

export interface JourneySeed {
  id: string
  category: 'director' | 'actor' | 'actress'
  title: string
  description: string
  person_name: string
  image_url: string
  timeline_data: { year: number; title: string; description: string }[]
  order_index: number
  created_at: string
}

export interface BlogSeed {
  id: string
  title: string
  description: string
  image_url: string
  content: string
  author_name: string
  published_date: string
  read_time: string
  is_published: boolean
  created_at: string
}

export const SEED_CAROUSEL: CarouselSeed[] = [
  {
    id: 'c1111111-1111-1111-1111-111111111111',
    title: 'Blade Runner 2049',
    description: 'Young Blade Runner K unearths a long-buried secret that leads him to track down former Blade Runner Rick Deckard in an atmospheric neon dystopia.',
    image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&q=90',
    movie_name: 'Blade Runner 2049',
    order_index: 1,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'c2222222-2222-2222-2222-222222222222',
    title: 'Interstellar',
    description: 'When Earth becomes uninhabitable, a team of ex-NASA astronauts embark on a daring interstellar mission through a newly opened wormhole near Saturn.',
    image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=90',
    movie_name: 'Interstellar',
    order_index: 2,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'c3333333-3333-3333-3333-333333333333',
    title: 'Oppenheimer',
    description: 'Christopher Nolan Oscar-sweeping biographical epic tracking J. Robert Oppenheimer and the Manhattan Project that reshaped civilization forever.',
    image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=90',
    movie_name: 'Oppenheimer',
    order_index: 3,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'c4444444-4444-4444-4444-444444444444',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    image_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1920&q=90',
    movie_name: 'Dune: Part Two',
    order_index: 4,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'c5555555-5555-5555-5555-555555555555',
    title: 'The Batman',
    description: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing the sadistic Riddler.',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=90',
    movie_name: 'The Batman',
    order_index: 5,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  }
]

export const SEED_EDITS: EditSeed[] = [
  {
    id: 'e1111111-1111-1111-1111-111111111111',
    title: 'Oppenheimer — The Destroyer of Worlds (Can You Hear The Music?)',
    description: 'A sensory cinematic montage synchronizing Ludwig Göransson breathtaking orchestral suite with J. Robert Oppenheimer moral reckoning.',
    video_url: 'https://www.youtube.com/embed/bK6ldnjE3Y0',
    youtube_id: 'bK6ldnjE3Y0',
    thumbnail_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80',
    editor_name: 'AestheticFilmHub',
    movie_name: 'Oppenheimer',
    duration: '3:42',
    is_published: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'e2222222-2222-2222-2222-222222222222',
    title: 'Blade Runner 2049 — Tears in Rain & Neon Isolation',
    description: 'Roger Deakins Oscar-winning lighting and soundscapes exploring Officer K journey through neon-lit Las Vegas ruins.',
    video_url: 'https://www.youtube.com/embed/4l35bZl2U-Q',
    youtube_id: '4l35bZl2U-Q',
    thumbnail_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&q=80',
    editor_name: 'CyberpunkCinema',
    movie_name: 'Blade Runner 2049',
    duration: '4:15',
    is_published: true,
    created_at: '2024-01-02T00:00:00Z'
  },
  {
    id: 'e3333333-3333-3333-3333-333333333333',
    title: 'Interstellar — No Time For Caution (Docking Scene 4K HDR)',
    description: 'The pulse-pounding Endurance spin sequence set to Hans Zimmer organ crescendo. One of the most intense scenes in modern film history.',
    video_url: 'https://www.youtube.com/embed/pB4ZcrATAPg',
    youtube_id: 'pB4ZcrATAPg',
    thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    editor_name: 'CosmicCinema',
    movie_name: 'Interstellar',
    duration: '4:50',
    is_published: true,
    created_at: '2024-01-03T00:00:00Z'
  },
  {
    id: 'e4444444-4444-4444-4444-444444444444',
    title: 'Dune: Part Two — Paul Atreides Rides Shai-Hulud',
    description: 'Epic sandworm sequence and desert warfare montage capturing Denis Villeneuve scale and Greig Fraser cinematography.',
    video_url: 'https://www.youtube.com/embed/Way9Dexny3w',
    youtube_id: 'Way9Dexny3w',
    thumbnail_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&q=80',
    editor_name: 'ArrakisEdits',
    movie_name: 'Dune: Part Two',
    duration: '3:55',
    is_published: true,
    created_at: '2024-01-04T00:00:00Z'
  },
  {
    id: 'e5555555-5555-5555-5555-555555555555',
    title: 'The Batman — Something in the Way & Red Flare Chase',
    description: 'Matt Reeves rain-slicked Gotham noir tribute focusing on the iconic Batmobile entrance and shadow-drenched action.',
    video_url: 'https://www.youtube.com/embed/mqqft2x_Aa4',
    youtube_id: 'mqqft2x_Aa4',
    thumbnail_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80',
    editor_name: 'GothamVisions',
    movie_name: 'The Batman',
    duration: '3:30',
    is_published: true,
    created_at: '2024-01-05T00:00:00Z'
  },
  {
    id: 'e6666666-6666-6666-6666-666666666666',
    title: 'Whiplash — Caravan & The Final Drum Solo',
    description: 'Damien Chazelle kinetic, razor-sharp editing showing Andrew Neiman pursuit of artistic perfection at any cost.',
    video_url: 'https://www.youtube.com/embed/ZZY-Ytrw2co',
    youtube_id: 'ZZY-Ytrw2co',
    thumbnail_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80',
    editor_name: 'RhythmCinephile',
    movie_name: 'Whiplash',
    duration: '5:12',
    is_published: true,
    created_at: '2024-01-06T00:00:00Z'
  }
]

export const SEED_TOP_MOVIES: TopMovieSeed[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Oppenheimer',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
    image_url: 'https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=90',
    why_top: 'Masterclass in non-linear tension, practical IMAX 70mm filmmaking, and Ludwig Göransson visceral score.',
    genre: 'Biographical Drama / Thriller',
    rating: 9.7,
    release_year: 2023,
    director: 'Christopher Nolan',
    runtime: '3h 00m',
    user_name: 'Sufyan (Lead Curator)',
    is_published: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.',
    image_url: 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=90',
    why_top: 'Emotional gravitational physics, mind-bending relativity, and Hans Zimmer most iconic organ crescendo.',
    genre: 'Sci-Fi / Adventure',
    rating: 9.6,
    release_year: 2014,
    director: 'Christopher Nolan',
    runtime: '2h 49m',
    user_name: 'CosmicVoyager',
    is_published: true,
    created_at: '2024-01-02T00:00:00Z'
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    title: 'Blade Runner 2049',
    description: 'Young Blade Runner K discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.',
    image_url: 'https://image.tmdb.org/t/p/original/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&q=90',
    why_top: 'Roger Deakins Oscar-winning lighting and sound design set the gold standard for modern neo-noir.',
    genre: 'Cyberpunk / Neo-Noir',
    rating: 9.5,
    release_year: 2017,
    director: 'Denis Villeneuve',
    runtime: '2h 44m',
    user_name: 'NeoTokyoCritic',
    is_published: true,
    created_at: '2024-01-03T00:00:00Z'
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    image_url: 'https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1920&q=90',
    why_top: 'An operatic desert spectacle that redefines modern blockbuster worldbuilding and scale.',
    genre: 'Sci-Fi / Epic',
    rating: 9.4,
    release_year: 2024,
    director: 'Denis Villeneuve',
    runtime: '2h 46m',
    user_name: 'ArrakisScholar',
    is_published: true,
    created_at: '2024-01-04T00:00:00Z'
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on Gotham City, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    image_url: 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=90',
    why_top: 'Heath Ledger timeless performance and Nolan realistic crime drama approach that elevated the entire superhero genre.',
    genre: 'Action / Crime / Drama',
    rating: 9.6,
    release_year: 2008,
    director: 'Christopher Nolan',
    runtime: '2h 32m',
    user_name: 'GothamKnight',
    is_published: true,
    created_at: '2024-01-05T00:00:00Z'
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    title: 'Whiplash',
    description: 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student potential.',
    image_url: 'https://image.tmdb.org/t/p/original/7fn624j5lj3xTme2SgiLCeuedmO.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1920&q=90',
    why_top: 'Unrelenting tempo, Oscar-winning sound mixing, and J.K. Simmons powerhouse performance.',
    genre: 'Drama / Music',
    rating: 9.3,
    release_year: 2014,
    director: 'Damien Chazelle',
    runtime: '1h 47m',
    user_name: 'TempoAnalyst',
    is_published: true,
    created_at: '2024-01-06T00:00:00Z'
  }
]

export const SEED_UNDERRATED_MOVIES: UnderratedMovieSeed[] = [
  {
    id: 'u1111111-1111-1111-1111-111111111111',
    title: 'Coherence',
    description: 'Strange things begin to happen when a group of eight friends at a dinner party experience a chain of reality-bending events on the evening of an anomalous comet passing.',
    image_url: 'https://image.tmdb.org/t/p/original/jpYkd9VWZJ8rO1hWpZzI9HpHpMp.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1920&q=90',
    why_underrated: 'Shot on a micro-budget with largely improvised dialogue, creating an airtight quantum puzzle that outshines blockbusters.',
    genre: 'Sci-Fi / Psychological Thriller',
    rating: 8.9,
    release_year: 2013,
    director: 'James Ward Byrkit',
    runtime: '1h 29m',
    user_name: 'PuzzleCinema',
    is_published: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'u2222222-2222-2222-2222-222222222222',
    title: 'Arrival',
    description: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.',
    image_url: 'https://image.tmdb.org/t/p/original/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=90',
    why_underrated: 'A deeply poignant exploration of linguistic relativity, memory, and grief masked as first contact sci-fi.',
    genre: 'Sci-Fi / Drama',
    rating: 9.1,
    release_year: 2016,
    director: 'Denis Villeneuve',
    runtime: '1h 56m',
    user_name: 'SemanticsFilm',
    is_published: true,
    created_at: '2024-01-02T00:00:00Z'
  },
  {
    id: 'u3333333-3333-3333-3333-333333333333',
    title: 'Under the Skin',
    description: 'An extraterrestrial disguised as a human woman drives around Scotland enticing lonely men into her hypnotic void.',
    image_url: 'https://image.tmdb.org/t/p/original/e81tnMzj7FzEOAoIKafbrkrVniW.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=90',
    why_underrated: 'Mica Levi avant-garde microtonal score and Jonathan Glazer hidden-camera realism create pure cinematic hypnosis.',
    genre: 'Sci-Fi / Horror / Art House',
    rating: 8.7,
    release_year: 2013,
    director: 'Jonathan Glazer',
    runtime: '1h 48m',
    user_name: 'ArtHouseVoyeur',
    is_published: true,
    created_at: '2024-01-03T00:00:00Z'
  },
  {
    id: 'u4444444-4444-4444-4444-444444444444',
    title: 'Past Lives',
    description: 'Nora and Hae Sung, two deeply connected childhood friends, are wrested apart after Nora family emigrates from South Korea. Two decades later, they are reunited in New York for one fateful week.',
    image_url: 'https://image.tmdb.org/t/p/original/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1920&q=90',
    why_underrated: 'Celine Song delicate debut captures the Korean concept of In-Yun (destiny) with unprecedented quiet grace.',
    genre: 'Romance / Drama',
    rating: 9.0,
    release_year: 2023,
    director: 'Celine Song',
    runtime: '1h 45m',
    user_name: 'MelancholyCinema',
    is_published: true,
    created_at: '2024-01-04T00:00:00Z'
  }
]

export const SEED_DEBATES: DebateSeed[] = [
  {
    id: 'deb-1',
    movie1_title: 'Oppenheimer (2023)',
    movie1_image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80',
    movie1_votes: 68,
    movie2_title: 'Interstellar (2014)',
    movie2_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    movie2_votes: 74,
    debate_topic: 'Which Christopher Nolan Masterpiece Has Greater Cultural & Cinematic Impact?',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'deb-2',
    movie1_title: 'Blade Runner (1982)',
    movie1_image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&q=80',
    movie1_votes: 42,
    movie2_title: 'Blade Runner 2049 (2017)',
    movie2_image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80',
    movie2_votes: 56,
    debate_topic: 'Original Cyberpunk Classic vs Villeneuve Modern Vision?',
    is_active: false,
    created_at: '2024-01-02T00:00:00Z'
  }
]

export const SEED_DEBATE_COMMENTS: DebateCommentSeed[] = [
  {
    id: 'c-1',
    debate_id: 'deb-1',
    comment_text: 'Interstellar makes you feel the visceral weight of human love across centuries. Hans Zimmer organ score is unmatched.',
    user_name: 'CooperTARS',
    likes: 18,
    is_visible: true,
    created_at: '2024-01-01T12:00:00Z'
  },
  {
    id: 'c-2',
    debate_id: 'deb-1',
    comment_text: 'Oppenheimer is a structural triumph. The editing in the second half cross-cutting between Straus hearing and the Trinity test is cinema history.',
    user_name: 'FilmTheorist99',
    likes: 24,
    is_visible: true,
    created_at: '2024-01-01T14:30:00Z'
  }
]

export const SEED_REVIEWS: ReviewSeed[] = [
  {
    id: 'rev-1',
    movie_name: 'Dune: Part Two (2024)',
    review_text: 'A monumental achievement in sci-fi worldbuilding. Denis Villeneuve orchestrates thunderous sound design and desert scale that demands the largest IMAX canvas possible.',
    why_good_bad: 'good',
    image_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&q=80',
    rating: 9.5,
    user_name: 'Sufyan (Editor)',
    is_published: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'rev-2',
    movie_name: 'Madame Web (2024)',
    review_text: 'Suffers from disjointed ADR dialogue, uninspired editing, and a generic screenplay that wastes a talented ensemble cast.',
    why_good_bad: 'bad',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80',
    rating: 3.2,
    user_name: 'HonestCritic',
    is_published: true,
    created_at: '2024-01-02T00:00:00Z'
  }
]

export const SEED_JOURNEYS: JourneySeed[] = [
  {
    id: 'j-nolan',
    category: 'director',
    title: 'Architect of Time and Practical Reality',
    description: 'From micro-budget 16mm indie Following to 70mm IMAX history with Oppenheimer and Interstellar.',
    person_name: 'Christopher Nolan',
    image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80',
    order_index: 1,
    timeline_data: [
      { year: 1998, title: 'Following', description: 'Debut indie feature shot on weekends for $6,000, introducing his non-linear puzzle structures.' },
      { year: 2000, title: 'Memento', description: 'Breakthrough reverse-chronological noir earning Academy Award screenplay nominations.' },
      { year: 2008, title: 'The Dark Knight', description: 'Elevates superhero cinema into an Oscar-winning crime epic in real IMAX.' },
      { year: 2014, title: 'Interstellar', description: 'Pioneers theoretical black hole astrophysics VFX and emotional sci-fi.' },
      { year: 2023, title: 'Oppenheimer', description: 'Sweeps 7 Academy Awards including Best Picture and Best Director.' }
    ],
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'j-villeneuve',
    category: 'director',
    title: 'Master of Atmosphere & Brutalist Scale',
    description: 'Canadian auteur renowned for Sicario, Arrival, Blade Runner 2049, and the Dune saga.',
    person_name: 'Denis Villeneuve',
    image_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80',
    order_index: 2,
    timeline_data: [
      { year: 2010, title: 'Incendies', description: 'Oscar-nominated French-Canadian tragedy that announced his world-class directorial voice.' },
      { year: 2013, title: 'Prisoners & Enemy', description: 'Hollywood breakthrough exploring moral complexity and psychological duality.' },
      { year: 2016, title: 'Arrival', description: 'Transcendent sci-fi earning 8 Academy Award nominations.' },
      { year: 2017, title: 'Blade Runner 2049', description: 'Delivers one of the most visually stunning sequels in cinema history.' },
      { year: 2024, title: 'Dune: Part Two', description: 'Solidifies his status as the definitive sci-fi visionary of our generation.' }
    ],
    created_at: '2024-01-02T00:00:00Z'
  },
  {
    id: 'j-gerwig',
    category: 'director',
    title: 'Poet of Female Identity & Modern Humanism',
    description: 'From mumblecore indie icon to historic Oscar-nominated writer-director.',
    person_name: 'Greta Gerwig',
    image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
    order_index: 3,
    timeline_data: [
      { year: 2012, title: 'Frances Ha', description: 'Co-wrote and starred in the definitive millennial comedy of self-discovery.' },
      { year: 2017, title: 'Lady Bird', description: 'Solo directorial debut earning 5 Oscar nominations including Best Director.' },
      { year: 2019, title: 'Little Women', description: 'Reinvents classic literature through a non-linear temporal tapestry.' },
      { year: 2023, title: 'Barbie', description: 'Breaks global box-office records with $1.4B+ and universal critical acclaim.' }
    ],
    created_at: '2024-01-03T00:00:00Z'
  }
]

export const SEED_BLOGS: BlogSeed[] = [
  {
    id: 'b-1',
    title: 'The Lost Art of 70mm IMAX & Pure Practical Cinematography',
    description: 'Why Christopher Nolan and Hoyte van Hoytema insist on chemical celluloid in an era of digital green screens.',
    image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80',
    content: 'In an era dominated by hyper-digital visual effects and LED volume walls, the mechanical whirr of a 15-perf 70mm IMAX camera represents an unyielding commitment to physical reality. Celluloid captures an organic grain structure and chemical color response that digital sensors cannot replicate.\n\nWhen light strikes physical silver halide crystals on film stock, it produces depth and resolution exceeding 18K digital equivalent. As seen in Oppenheimer, capturing extreme close-ups of human eyes on large-format film creates an intimate psychological realism that transports viewers directly into the emotional state of the character.',
    author_name: 'Sufyan Film Scholar',
    published_date: '2024-02-10',
    read_time: '6 min read',
    is_published: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'b-2',
    title: 'How Sound Design Drives Sci-Fi Masterpieces: From Zimmer to Mica Levi',
    description: 'Analyzing the auditory architecture that turns good cinema into unforgettable sensory experiences.',
    image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    content: 'Sound is 50% of the cinematic experience, yet it is often the least understood by casual audiences. In Interstellar, Hans Zimmer famously chose a church organ as the primary instrument rather than conventional brass or strings—symbolizing human breath, sacred aspiration, and the cosmic silence of the void.\n\nContrasting this with Denis Villeneuve Dune saga, sound designers Mark Mangini and Theo Green crafted thousands of real-world acoustic recordings—from beetles in desert sand to vocal sub-harmonics—to make Arrakis feel ancient, alive, and tangible.',
    author_name: 'CinemaAcoustics',
    published_date: '2024-02-14',
    read_time: '5 min read',
    is_published: true,
    created_at: '2024-01-02T00:00:00Z'
  }
]
