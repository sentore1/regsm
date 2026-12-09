'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../../../AdminShell'
import JournalForm from '../../JournalForm'

export default function EditJournalPage() {
  const { id } = useParams<{ id: string }>()
  const [journal, setJournal] = useState<any>(null)
  const [board, setBoard]     = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const [{ data: j }, { data: b }] = await Promise.all([
        sb.from('journals').select('*').eq('id', id).single(),
        sb.from('editorial_board').select('*').eq('journal_id', id).order('sort_order'),
      ])
      if (j) {
        // Convert publication_types array back to comma string for the form
        setJournal({
          ...j,
          publication_types: Array.isArray(j.publication_types)
            ? j.publication_types.join(', ')
            : j.publication_types ?? '',
        })
      }
      setBoard(b ?? [])
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return (
    <AdminShell>
      <div className="flex items-center justify-center h-64 text-gray-400">Loading…</div>
    </AdminShell>
  )

  if (!journal) return (
    <AdminShell>
      <div className="flex items-center justify-center h-64 text-red-500">Journal not found.</div>
    </AdminShell>
  )

  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Journal</h1>
          <p className="text-sm text-gray-500 mt-1">{journal.name}</p>
        </div>
        <JournalForm mode="edit" initial={journal} boardInitial={board} />
      </div>
    </AdminShell>
  )
}
