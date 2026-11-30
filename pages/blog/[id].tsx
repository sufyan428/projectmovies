import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, useScroll, useSpring } from 'framer-motion'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import { supabase, type Blog } from '../../lib/supabase'
import { SEED_BLOGS } from '../../lib/seedData'

export default function BlogDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [post, setPost] = useState<Blog | null>(null)
  const { scrollYProgress } = useScroll()
  const progressX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    if (!id || typeof id !== 'string') return
    let active = true
    supabase
      .from('blogs')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return
        setPost(data || SEED_BLOGS.find((b) => b.id === id) || SEED_BLOGS[0])
      })
    return () => {
      active = false
    }
  }, [id])

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f2efe9] text-[#0a0a0d]">
        <Header />
        <main className="pt-28 pb-24 max-w-3xl mx-auto px-4">
          <div className="h-96 bg-[#e5e0d5] animate-pulse" />
        </main>
        <Footer />
      </div>
    )
  }

  const paragraphs = (post.content || post.description || '')
    .split(/\n\n+/)
    .map((p: string) => p.trim())
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-[#f2efe9] text-[#0a0a0d]">
      <SEOHead title={post.title} description={post.description || post.title} />
      <Header />

      <motion.div
        style={{ scaleX: progressX }}
        className="fixed top-16 sm:top-[72px] inset-x-0 h-[3px] bg-[#e6323a] origin-left z-40"
      />

      <div className="bg-[#060608] text-[#f4f2ec] pt-24 pb-12 border-b border-[#22242d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            href="/blog"
            className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#989aa3] hover:text-[#f4f2ec] mb-6"
          >
            Back to Journal
          </Link>

          <span className="hz-eyebrow block mb-2.5">
            {post.read_time || '6 min read'} · {post.author_name || 'HighZone Editorial'}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#f4f2ec] leading-[1.08]">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#d6d3cb] leading-snug">
              {post.description}
            </p>
          )}
        </div>
      </div>

      <main className="py-12 sm:py-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0a0d] border border-[#0a0a0d]/15 shadow-xl mb-12">
            <ImageWithFallback
              src={post.image_url}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="max-w-3xl mx-auto space-y-6 text-base sm:text-lg text-[#24262c] leading-[1.85]">
            {paragraphs.map((para: string, idx: number) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:mr-3 first-letter:mt-1 first-letter:text-[#e6323a]'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-14 pt-8 border-t border-[#0a0a0d]/20 flex items-center justify-between gap-4">
            <span className="text-xs text-[#5a5c66]">HighZone Journal</span>
            <Link href="/blog" className="hz-btn-ink">
              More Essays
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
