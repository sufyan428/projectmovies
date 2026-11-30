import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
import { supabase, type Blog } from '../../lib/supabase'
import { SEED_BLOGS } from '../../lib/seedData'

export default function BlogIndexPage() {
  const [posts, setPosts] = useState<Blog[]>(SEED_BLOGS)

  useEffect(() => {
    let active = true
    supabase
      .from('blogs')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) setPosts(data)
      })
    return () => {
      active = false
    }
  }, [])

  const lead = posts[0]
  const rest = posts.slice(1)

  return (
    <div className="min-h-screen bg-[#f2efe9] text-[#0a0a0d]">
      <SEOHead
        title="Cinema Journal"
        description="Essays on cinematography, sound architecture, and film editing."
      />
      <Header />

      <div className="bg-[#060608] text-[#f4f2ec] pt-24 pb-10 border-b border-[#22242d]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <span className="hz-eyebrow block mb-2">Print Edition</span>
          <KineticTitle
            as="h1"
            className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
          >
            Cinema <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">Journal</span>
          </KineticTitle>
        </div>
      </div>

      <main className="py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {lead && (
            <Link
              href={`/blog/${lead.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[#0a0a0d]/20 items-center"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0d] border border-[#0a0a0d]/15">
                <ImageWithFallback
                  src={lead.image_url}
                  alt={lead.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#e6323a] text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  Cover Essay
                </span>
              </div>

              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e6323a]">
                  {lead.read_time || '6 min read'}
                </span>
                <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors leading-[1.12]">
                  {lead.title}
                </h2>
                <p className="mt-4 text-base text-[#3c3e46] leading-relaxed">{lead.description}</p>
                <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#0a0a0d] border-b border-[#0a0a0d] pb-1 group-hover:text-[#e6323a] group-hover:border-[#e6323a] transition-colors">
                  Read Full Essay
                </span>
              </div>
            </Link>
          )}

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {rest.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0d] border border-[#0a0a0d]/15">
                  <ImageWithFallback
                    src={post.image_url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover hz-silver-pull group-hover:scale-105"
                  />
                </div>
                <div className="mt-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e6323a]">
                    {post.read_time || '5 min read'}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0a0a0d] group-hover:text-[#e6323a] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4a4c54] line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
