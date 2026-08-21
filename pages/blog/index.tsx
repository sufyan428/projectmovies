import { useState, useEffect } from 'react'
import { supabase, Blog, getFallbackBlogs } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Link from 'next/link'
import { FiClock, FiUser, FiArrowRight, FiBookOpen } from 'react-icons/fi'

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        setBlogs(getFallbackBlogs())
      } else {
        setBlogs(data)
      }
    } catch (err) {
      setBlogs(getFallbackBlogs())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Cinephile Journal - Cinema Essays & Deep Dives"
        description="Insightful articles on cinematography, sound design, international auteurs, and film history."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
            <FiBookOpen className="w-4 h-4" />
            <span>THE CINEPHILE JOURNAL</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Cinema <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Essays</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Scholarly and engaging essays exploring the craft of moving pictures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.id}`}
              className="group glass-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                  <ImageWithFallback
                    src={blog.image_url}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wide">
                    {blog.read_time || '6 min read'}
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1 mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {blog.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                <span>{blog.author_name || 'Cinephile Scholar'}</span>
                <div className="flex items-center gap-1 font-bold text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>Read Article</span>
                  <FiArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
