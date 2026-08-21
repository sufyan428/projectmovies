import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase, Edit, getFallbackEdits } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import VideoModal from '../../components/ui/VideoModal'
import Link from 'next/link'
import { FiArrowLeft, FiPlay, FiUser } from 'react-icons/fi'

export default function EditDetailPage({ editId }: { editId?: string }) {
  const router = useRouter()
  const id = editId || (router.query.id as string)
  const [edit, setEdit] = useState<Edit | null>(null)
  const [loading, setLoading] = useState(true)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchEdit(id)
  }, [id])

  const fetchEdit = async (eId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('edits')
        .select('*')
        .eq('id', eId)
        .single()

      if (error || !data) {
        const fallback = getFallbackEdits().find(e => e.id === eId) || getFallbackEdits()[0]
        setEdit(fallback)
      } else {
        setEdit(data)
      }
    } catch (err) {
      const fallback = getFallbackEdits().find(e => e.id === eId) || getFallbackEdits()[0]
      setEdit(fallback)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !edit) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse text-center">
          <div className="h-64 bg-gray-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title={`${edit.title} - Video Edit`}
        description={edit.description || 'Watch cinematic tribute on Cinephile.'}
      />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/edits"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-pink-400 mb-8 group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Edits</span>
        </Link>

        <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-gray-800">
            <iframe
              src={edit.video_url.includes('embed') ? edit.video_url : `https://www.youtube.com/embed/${edit.youtube_id || 'KPLWWIOCOOQ'}`}
              title={edit.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white mb-2">{edit.title}</h1>
            {edit.movie_name && (
              <p className="text-sm font-semibold text-cyan-400 mb-4">{edit.movie_name}</p>
            )}
            <p className="text-gray-300 text-base leading-relaxed mb-6">{edit.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2">
                <FiUser className="w-4 h-4 text-accent" />
                <span>Edited by {edit.editor_name}</span>
              </div>
              <span>Published {new Date(edit.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

EditDetailPage.getInitialProps = ({ query }: { query: { id: string } }) => {
  return { editId: query.id }
}
