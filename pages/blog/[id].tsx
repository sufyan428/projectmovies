import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase, Blog, getFallbackBlogs } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiArrowLeft, FiClock, FiUser, FiCalendar } from 'react-icons/fi'

export default function BlogDetailPage({ blogId }: { blogId?: string }) {
  const router = useRouter()
  const id = blogId || (router.query.id as string)
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    fetchBlog(id)
  }, [id])

  const fetchBlog = async (bId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('id', bId)
        .single()

      if (error || !data) {
        const fallback = getFallbackBlogs().find(b => b.id === bId) || getFallbackBlogs()[0]
        setBlog(fallback)
      } else {
        setBlog(data)
      }
    } catch (err) {
      const fallback = getFallbackBlogs().find(b => b.id === bId) || getFallbackBlogs()[0]
      setBlog(fallback)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !blog) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-pulse">
          <div className="h-64 bg-gray-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title={`${blog.title} - Cinephile Journal`}
        description={blog.description || 'Read on Cinephile Journal.'}
        image={blog.image_url}
      />
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mb-8 group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Essays</span>
        </Link>

        <article className="space-y-8">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold uppercase">
              {blog.read_time || '6 min read'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {blog.title}
            </h1>
            
            <div className="flex items-center gap-4 text-xs text-gray-400 pt-2 border-t border-gray-800">
              <span className="flex items-center gap-1.5">
                <FiUser className="w-3.5 h-3.5 text-accent" />
                {blog.author_name || 'Sufyan Film Scholar'}
              </span>
              <span className="flex items-center gap-1.5">
                <FiCalendar className="w-3.5 h-3.5 text-cyan-400" />
                {blog.published_date || '2024-02-14'}
              </span>
            </div>
          </div>

          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src={blog.image_url}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="glass-card p-6 sm:p-10 rounded-3xl prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-6 text-base sm:text-lg">
            {blog.content.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}

BlogDetailPage.getInitialProps = ({ query }: { query: { id: string } }) => {
  return { blogId: query.id }
}
