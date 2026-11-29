import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase, Blog, getFallbackBlogs } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiArrowRight } from 'react-icons/fi'

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>(getFallbackBlogs())

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
        if (!error && data && data.length > 0) {
          setBlogs(data)
        }
      } catch {
        // Fallback already set
      }
    }
    fetchBlogs()
  }, [])

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="The HighZone Journal | Cinema Essays"
        description="Long-form essays on 70mm cinematography, sound design, noir lighting, and international auteurs."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-10 mb-12 max-w-2xl">
          <span className="hz-eyebrow">The HighZone Journal</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
            Cinema Essays
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed">
            In-depth writing on lighting, editing rhythm, architecture, and filmmaking craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.id}`}
              data-testid={`blog-card-${idx}`}
              className="group hz-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <ImageWithFallback
                    src={blog.image_url}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                    <span>{blog.read_time || '5 min read'}</span>
                    {blog.published_date && (
                      <>
                        <span className="text-[#6e6b65]">·</span>
                        <span className="text-[#a3a099]">{blog.published_date}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-2 leading-snug">
                    {blog.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#a3a099] leading-relaxed line-clamp-3">
                    {blog.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-[#24242b] flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6e6b65]">{blog.author_name || 'HighZone Editorial'}</span>
                <span className="text-[#d4a253] inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Essay</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
