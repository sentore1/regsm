import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import SubmitClient from './SubmitClient'
import { createStaticClient } from '@/lib/supabase/static'
import { connection } from 'next/server'

export async function generateStaticParams() {
  const sb = createStaticClient()
  const { data } = await sb.from('journals').select('slug').eq('active', true)
  return (data ?? []).map(j => ({ slug: j.slug }))
}

export default async function SubmitPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection()
  const { slug } = await params
  const sb = await createClient()
  const { data: journal } = await sb
    .from('journals')
    .select('id, slug, name, short_name, cover_color, accent_color, publication_types')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  if (!journal) notFound()

  return <SubmitClient journal={journal} />
}
