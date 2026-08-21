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
  SEED_BLOGS
} from './seedData'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://hnayntkjqqywbnjxchwg.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuYXludGtqcXF5d2JuanhjaHdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NzI5NzcsImV4cCI6MjA3NTA0ODk3N30.wMS82ZvkfUlS0dzjpSvzCwB03i68d_DaR2dpGYBDJc8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)


// Database Entity Interfaces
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
  youtube_id?: string
  thumbnail_url?: string
  editor_name: string
  movie_name: string | null
  duration?: string
  user_id?: string | null
  is_published: boolean
  created_at: string
}

export interface TopMovie {
  id: string
  title: string
  description: string
  image_url: string
  backdrop_url?: string
  why_top: string | null
  genre?: string
  rating?: number
  release_year?: number
  director?: string
  runtime?: string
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
  backdrop_url?: string
  why_underrated: string | null
  genre?: string
  rating?: number
  release_year?: number
  director?: string
  runtime?: string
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
  rating?: number
  user_name: string
  user_id?: string | null
  is_published: boolean
  created_at: string
}

export interface Debate {
  id: string
  movie1_title: string
  movie1_image: string
  movie1_votes?: number
  movie2_title: string
  movie2_image: string
  movie2_votes?: number
  debate_topic: string | null
  is_active: boolean
  created_at: string
}

export interface DebateComment {
  id: string
  debate_id: string
  comment_text: string
  user_name: string
  likes?: number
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
  read_time?: string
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

// Fallback Retrieval Helpers (Guarantees zero blank screen state)
export const getFallbackCarousel = (): Carousel[] => SEED_CAROUSEL
export const getFallbackTopMovies = (): TopMovie[] => SEED_TOP_MOVIES
export const getFallbackUnderrated = (): UnderratedMovie[] => SEED_UNDERRATED_MOVIES
export const getFallbackEdits = (): Edit[] => SEED_EDITS
export const getFallbackDebates = (): Debate[] => SEED_DEBATES
export const getFallbackReviews = (): Review[] => SEED_REVIEWS
export const getFallbackJourneys = (): Journey[] => SEED_JOURNEYS
export const getFallbackBlogs = (): Blog[] => SEED_BLOGS

// Utility Functions
export const uploadImage = async (file: File, bucket: string = 'images'): Promise<string> => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
  const filePath = `${fileName}`

  const { error } = await supabase.storage.from(bucket).upload(filePath, file)
  if (error) throw error

  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(filePath)
  return publicUrl
}

export const uploadVideo = async (file: File): Promise<string> => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
  const filePath = `${fileName}`

  const { error } = await supabase.storage.from('videos').upload(filePath, file)
  if (error) throw error

  const { data: { publicUrl } } = supabase.storage.from('videos').getPublicUrl(filePath)
  return publicUrl
}

export const validateImageType = (file: File): boolean => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  return validTypes.includes(file.type)
}

export const validateVideoType = (file: File): boolean => {
  const validTypes = ['video/mp4', 'video/webm']
  return validTypes.includes(file.type)
}

export const validateFileSize = (file: File, maxSizeMB: number = 15): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return file.size <= maxSizeBytes
}
