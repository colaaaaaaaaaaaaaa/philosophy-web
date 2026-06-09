export interface TaxonomyEntry {
  key: string
  label: string
  description?: string
}

export interface Idea {
  id: string
  term: string
  term_original?: string
  summary: string
  detail?: string // Markdown
}

export interface WorkRef {
  id: string
  title: string
  relation: 'primary' | 'secondary'
}

export interface Philosopher {
  id: string
  name: string
  name_original?: string
  aliases?: string[]
  birth?: string
  death?: string
  nationality?: string
  era: string
  schools: string[]
  region?: string
  avatar?: string
  type?: 'philosopher' | 'writer'
  intro: string
  main_ideas: Idea[]
  representative_works: WorkRef[]
}

export interface Excerpt {
  id: string
  chapter: string
  context?: string
  text: string
  text_original?: string
  highlight_sentences?: string[]
  translator_notes?: string
}

export interface Translation {
  language: string
  translator: string
  publisher: string
  year: number
  notes?: string
}

export interface Work {
  id: string
  title: string
  title_original?: string
  author_id: string
  year?: number
  type: 'book' | 'essay' | 'letter' | 'lecture' | 'other'
  summary: string
  key_themes: string[]
  excerpts: Excerpt[]
  translations?: Translation[]
}

export interface ReferenceLink {
  label: string
  url: string
  desc: string
}

export interface ReferenceCategory {
  key: string
  label: string
  links: ReferenceLink[]
}

export interface ReferencesData {
  categories: ReferenceCategory[]
}

export interface SiteConfig {
  title: string
  subtitle: string
  featured_philosophers: string[]
}
