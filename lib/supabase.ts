import { createClient } from '@supabase/supabase-js'
import {
  SEED_CAROUSEL,
  SEED_TOP_MOVIES,
  SEED_UNDERRATED_MOVIES,
  SEED_EDITS,
  SEED_DEBATES,
  SEED_DEBATE_COMMENTS,
  SEED_REVIEWS,
  SEED_JOURNEYS,
  SEED_BLOGS,
} from './seedData'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://hnayntkjqqywbnjxchwg.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuYXludGtqcXF5d2JuanhjaHdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NzI5NzcsImV4cCI6MjA3NTA0ODk3N30.wMS82ZvkfUlS0dzjpSvzCwB03i68d_DaR2dpGYBDJc8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface User {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface Carousel {
  id: string
  title: string
  description: string | null
  image_url: string
  movie_name: string | null
  trailer_url?: string | null
  target_href?: string | null
  order_index: number
  is_active: boolean
  created_at: string
  updated_at?: string
}

export interface Edit {
  id: string
  title: string
  description: string | null
  video_url: string
  thumbnail_url?: string | null
  editor_name: string
  movie_name: string | null
  duration?: string | null
  user_id?: string | null
  is_published: boolean
  created_at: string
}

export interface TopMovie {
  id: string
  title: string
  description: string
  image_url: string
  backdrop_url?: string | null
  why_top: string | null
  genre?: string | null
  rating?: number | null
  release_year?: number | null
  director?: string | null
  runtime?: string | null
  trailer_url?: string | null
  user_name: string
  user_id?: string | null
  is_published: boolean
  week_number?: number | null
  created_at: string
}

export interface UnderratedMovie {
  id: string
  title: string
  description: string
  image_url: string
  backdrop_url?: string | null
  why_underrated: string | null
  genre?: string | null
  rating?: number | null
  release_year?: number | null
  director?: string | null
  runtime?: string | null
  trailer_url?: string | null
  user_name: string
  user_id?: string | null
  is_published: boolean
  created_at: string
}

export interface Review {
  id: string
  movie_name: string
  review_text: string
  why_good_bad: string | null
  image_url: string | null
  rating?: number | null
  user_name: string
  user_id?: string | null
  is_published: boolean
  created_at: string
}

export interface Debate {
  id: string
  movie1_title: string
  movie1_image: string
  movie1_votes?: number | null
  movie2_title: string
  movie2_image: string
  movie2_votes?: number | null
  debate_topic: string | null
  is_active: boolean
  created_at: string
}

export interface DebateComment {
  id: string
  debate_id: string
  comment_text: string
  user_name: string
  user_id?: string | null
  is_visible: boolean
  created_at: string
}

export interface JourneyTimelineItem {
  year: number
  title: string
  description: string
}

export interface Journey {
  id: string
  category: 'actor' | 'actress' | 'director'
  title: string
  description: string | null
  person_name: string
  image_url: string
  timeline_data: JourneyTimelineItem[]
  order_index: number
  created_at: string
}

export interface Blog {
  id: string
  title: string
  description: string | null
  image_url: string
  content: string
  author_name: string | null
  published_date: string | null
  read_time?: string | null
  is_published: boolean
  created_at: string
}

export interface Newsletter {
  id: string
  title: string
  description: string | null
  image_url: string | null
  is_active: boolean
  created_at: string
}

export const getFallbackCarousel = (): Carousel[] => SEED_CAROUSEL
export const getFallbackTopMovies = (): TopMovie[] => SEED_TOP_MOVIES
export const getFallbackUnderratedMovies = (): UnderratedMovie[] => SEED_UNDERRATED_MOVIES
export const getFallbackEdits = (): Edit[] => SEED_EDITS
export const getFallbackDebates = (): Debate[] => SEED_DEBATES
export const getFallbackDebateComments = (debateId?: string): DebateComment[] =>
  debateId ? SEED_DEBATE_COMMENTS.filter((c) => c.debate_id === debateId) : SEED_DEBATE_COMMENTS
export const getFallbackReviews = (): Review[] => SEED_REVIEWS
export const getFallbackJourneys = (): Journey[] => SEED_JOURNEYS
export const getFallbackBlogs = (): Blog[] => SEED_BLOGS

export async function uploadImage(file: File, bucket = 'images'): Promise<string | null> {
  const ext = file.name.split('.').pop() || 'jpg'
  const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(filePath, file)
  if (error) {
    console.error('Upload error:', error)
    return null
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath)
  return data.publicUrl
}
