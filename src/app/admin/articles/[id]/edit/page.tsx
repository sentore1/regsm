'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../../../AdminShell'
import ArticleForm from '../../ArticleForm'

export default function EditArticlePage() {
  const { id } = useParams<{ id: string }>()
  const [article, setArticle] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const { data } = await sb.from('articles').select('*').eq('id', id).single()
      setArticle(data)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return (
    <AdminShell>
      <div className="flex items-center justify-center h-64 text-gray-400">Loading…</div>
    </AdminShell>
  )

  if (!article) return (
    <AdminShell>
      <div className="flex items-center justify-center h-64 text-red-500">Article not found.</div>
    </AdminShell>
  )

  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Article</h1>
          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{article.title}</p>
        </div>
        <ArticleForm mode="edit" initial={article} />
      </div>
    </AdminShell>
  )
}
