import { createStaticClient } from '@/lib/supabase/static'
import HomeClient from './HomeClient'

export default async function HomePage() {
  const sb = createStaticClient()

  const { data: journals } = await sb
    .from('journals')
    .select('id, slug, name, short_name, issn, cover_color, accent_color, description, impact_factor, frequency, cover_image_url')
    .eq('active', true)
    .order('name')

  return <HomeClient journals={journals ?? []} />
}
