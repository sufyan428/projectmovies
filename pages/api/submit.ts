import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://hnayntkjqqywbnjxchwg.supabase.co'
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuYXludGtqcXF5d2JuanhjaHdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NzI5NzcsImV4cCI6MjA3NTA0ODk3N30.wMS82ZvkfUlS0dzjpSvzCwB03i68d_DaR2dpGYBDJc8'

const supabaseServer = createClient(supabaseUrl, supabaseKey)

const DEFAULT_POSTER = 'https://image.tmdb.org/t/p/w780/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg'
const DEFAULT_BACKDROP = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'
const DEFAULT_TRAILER = 'https://www.youtube.com/embed/uYPbbksJxIg'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' })
  }

  try {
    const {
      submissionType,
      title,
      description,
      whyNote,
      videoOrImageUrl,
      userName,
      genre,
      rating,
    } = req.body || {}

    const cleanTitle = String(title || '').trim()
    const cleanDesc = String(description || '').trim()
    if (!cleanTitle || !cleanDesc) {
      return res.status(400).json({ success: false, error: 'Title and description are required.' })
    }

    const cleanUser = String(userName || 'HighZone Reader').trim()
    const cleanMedia = String(videoOrImageUrl || '').trim()
    const safePoster = cleanMedia.startsWith('http') ? cleanMedia : DEFAULT_POSTER

    let insertResult

    if (submissionType === 'top-movie') {
      insertResult = await supabaseServer
        .from('top_movies')
        .insert([
          {
            title: cleanTitle,
            description: cleanDesc,
            why_top: String(whyNote || cleanDesc).trim(),
            image_url: safePoster,
            backdrop_url: DEFAULT_BACKDROP,
            genre: genre || 'Drama',
            rating: rating ? Number(rating) : 9.0,
            release_year: new Date().getFullYear(),
            director: 'Community Pick',
            runtime: '2h 10m',
            trailer_url: DEFAULT_TRAILER,
            user_name: cleanUser,
            is_published: true,
          },
        ])
        .select()
    } else if (submissionType === 'underrated-movie') {
      insertResult = await supabaseServer
        .from('underrated_movies')
        .insert([
          {
            title: cleanTitle,
            description: cleanDesc,
            why_underrated: String(whyNote || cleanDesc).trim(),
            image_url: safePoster,
            backdrop_url: DEFAULT_BACKDROP,
            genre: genre || 'Hidden Gem',
            rating: rating ? Number(rating) : 8.7,
            release_year: new Date().getFullYear(),
            director: 'Community Pick',
            runtime: '1h 55m',
            trailer_url: DEFAULT_TRAILER,
            user_name: cleanUser,
            is_published: true,
          },
        ])
        .select()
    } else if (submissionType === 'edit') {
      insertResult = await supabaseServer
        .from('edits')
        .insert([
          {
            title: cleanTitle,
            description: cleanDesc,
            video_url: cleanMedia.startsWith('http') ? cleanMedia : DEFAULT_TRAILER,
            thumbnail_url: DEFAULT_BACKDROP,
            movie_name: cleanTitle,
            editor_name: cleanUser,
            duration: '3:00',
            is_published: true,
          },
        ])
        .select()
    } else {
      insertResult = await supabaseServer
        .from('reviews')
        .insert([
          {
            movie_name: cleanTitle,
            review_text: cleanDesc,
            why_good_bad: String(whyNote || '').toLowerCase().includes('bad') ? 'bad' : 'good',
            image_url: safePoster,
            rating: rating ? Number(rating) : 8.8,
            user_name: cleanUser,
            is_published: true,
          },
        ])
        .select()
    }

    if (insertResult.error) {
      return res.status(500).json({
        success: false,
        error: insertResult.error.message || 'Database rejected the submission.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Submission published to HighZone.',
      data: insertResult.data?.[0],
    })
  } catch (err: unknown) {
    return res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    })
  }
}
