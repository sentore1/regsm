import { createClient } from '@/lib/supabase/server'
import HomeClient from './HomeClient'

export const instant = false

export default async function HomePage() {
  const sb = await createClient()

  const [{ data: journals }, { data: rawArticles }] = await Promise.all([
    sb.from('journals')
      .select('id, slug, name, short_name, issn, cover_color, accent_color, description, impact_factor, frequency')
      .eq('active', true)
      .order('name'),
    sb.from('articles')
      .select('id, title, authors, abstract, keywords, volume, issue, year, journal_id, journals(id, slug, name, short_name, cover_color, accent_color)')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(12),
  ])

  // Flatten the joined journal onto each article
  const articles = (rawArticles ?? []).map(a => ({
    ...a,
    journal: a.journals as any,
  }))

  return <HomeClient journals={journals ?? []} articles={articles} />
}
