import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { supabase, Edit, getFallbackEdits } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import { FiArrowLeft } from 'react-icons/fi'

export default function EditDetailPage() {
  const router = useRouter()
  const id = router.query.id as string
  const [edit, setEdit] = useState<Edit | null>(null)

  useEffect(() => {
    if (!id) return
    const load = async () => {
      try {
        const { data, error } = await supabase.from('edits').select('*').eq('id', id).single()
        if (!error && data) setEdit(data)
        else setEdit(getFallbackEdits().find((e) => e.id === id) || getFallbackEdits()[0])
      } catch {
        setEdit(getFallbackEdits().find((e) => e.id === id) || getFallbackEdits()[0])
      }
    }
    load()
  }, [id])

  if (!edit) {
    return (
      <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="aspect-video bg-[#111114] border border-[#24242b] animate-pulse" />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead title={`${edit.title} | HighZone Edits`} description={edit.description || edit.title} />
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Link
          href="/edits"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Montages</span>
        </Link>

        <div className="aspect-video w-full bg-black border border-[#24242b] overflow-hidden mb-8">
          <iframe
            src={edit.video_url}
            title={edit.title}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>

        <span className="hz-eyebrow">{edit.movie_name || 'Montage'}</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
          {edit.title}
        </h1>
        {edit.description && (
          <p className="mt-4 text-sm sm:text-base text-[#a3a099] leading-relaxed max-w-3xl">
            {edit.description}
          </p>
        )}
        <p className="mt-4 font-mono text-xs text-[#6e6b65]">Edited by {edit.editor_name}</p>
      </main>
      <Footer />
    </div>
  )
}
