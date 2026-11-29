import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { supabase, Blog, getFallbackBlogs } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiArrowLeft } from 'react-icons/fi'

export default function BlogDetailPage() {
  const router = useRouter()
  const id = router.query.id as string
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    const load = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .eq('id', id)
          .single()
        if (error || !data) {
          setBlog(getFallbackBlogs().find((b) => b.id === id) || getFallbackBlogs()[0])
        } else {
          setBlog(data)
        }
      } catch {
        setBlog(getFallbackBlogs().find((b) => b.id === id) || getFallbackBlogs()[0])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading || !blog) {
    return (
      <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-20">
          <div className="h-72 bg-[#111114] border border-[#24242b] animate-pulse" />
        </div>
        <Footer />
      </div>
    )
  }

  const paragraphs = (blog.content || '')
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title={`${blog.title} | HighZone Journal`}
        description={blog.description || blog.title}
        image={blog.image_url}
      />
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>

        <article>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253]">
            <span>{blog.read_time || '5 min read'}</span>
            {blog.published_date && (
              <>
                <span className="text-[#6e6b65]">·</span>
                <span className="text-[#a3a099]">{blog.published_date}</span>
              </>
            )}
            <span className="text-[#6e6b65]">·</span>
            <span className="text-[#a3a099]">{blog.author_name || 'HighZone Editorial'}</span>
          </div>

          <h1
            data-testid="blog-detail-title"
            className="font-serif text-4xl sm:text-5xl font-bold text-[#f5f2eb] mt-3 leading-tight"
          >
            {blog.title}
          </h1>

          {blog.description && (
            <p className="mt-4 font-serif italic text-xl text-[#a3a099] leading-relaxed">
              {blog.description}
            </p>
          )}

          <div className="relative aspect-video w-full my-10 overflow-hidden bg-black border border-[#24242b]">
            <ImageWithFallback
              src={blog.image_url}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6 text-base sm:text-lg text-[#d8d5ce] leading-[1.85]">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
