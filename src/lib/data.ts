// All journal and article data is now stored in Supabase.
// These types are kept for backwards compatibility with any remaining imports.

export type Journal = {
  id: string
  slug: string
  name: string
  short_name: string
  issn: string | null
  eissn: string | null
  description: string | null
  cover_color: string
  accent_color: string
  frequency: string | null
  impact_factor: string | null
  current_volume: number
  current_issue: number
  current_year: number
  editor: string | null
  editor_affiliation: string | null
  scope: string | null
  publication_types: string[] | null
  active: boolean
}

export type Article = {
  id: string
  journal_id: string
  title: string
  authors: string[] | null
  abstract: string | null
  keywords: string[] | null
  doi: string | null
  pages: string | null
  volume: number | null
  issue: number | null
  year: number | null
  status: 'draft' | 'published' | 'retracted'
  pdf_url: string | null
}
