'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, BookMarked } from 'lucide-react'

export default function ChooseJournalPage() {
  const router = useRouter()
  const [journals, setJournals] = useState<any[]>([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { router.replace('/auth/login?next=/dashboard/submit'); return }
      const { data } = await sb.from('journals')
        .select('id, slug, name, short_name, cover_color, accent_color, description, impact_factor, frequency, publication_types')
        .eq('active', true)
        .order('name')
      setJournals(data ?? [])
      setLoading(false)
    }
    load()
  }, [router])

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#0f2744] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#0f2744] text-white py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-white/60 text-xs mb-1">New Submission</p>
          <h1 className="text-2xl font-bold">Choose a Journal</h1>
          <p className="text-white/60 text-sm mt-1">Select the journal you want to submit your manuscript to.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        {journals.map(j => (
          <Link key={j.id} href={`/journals/${j.slug}/submit`}
            className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center gap-5 hover:shadow-md hover:border-gray-300 transition-all group">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: j.cover_color }}>
              <BookMarked className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-[#0f2744] text-sm leading-snug mb-1">{j.name}</div>
              <div className="text-xs text-gray-500 leading-relaxed line-clamp-2">{j.description}</div>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                {j.impact_factor && (
                  <span className="text-[11px] font-medium text-gray-500">IF {j.impact_factor}</span>
                )}
                {j.frequency && (
                  <span className="text-[11px] font-medium text-gray-500">{j.frequency}</span>
                )}
                {(j.publication_types ?? []).map((t: string) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full font-medium text-white"
                    style={{ backgroundColor: j.cover_color }}>{t}</span>
                ))}
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-[#0f2744] shrink-0 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  )
}
