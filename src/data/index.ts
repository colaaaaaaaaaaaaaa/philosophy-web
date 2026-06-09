import type { Philosopher, Work, TaxonomyEntry, SiteConfig, ReferenceCategory } from '../types'

// ─── Globs ───
const philosopherModules = import.meta.glob<Philosopher>(
  '../../data/philosophers/*.json',
  { eager: true }
)
const workModules = import.meta.glob<Work>(
  '../../data/works/*.json',
  { eager: true }
)

// ─── Raw arrays ───
const philosophers = Object.values(philosopherModules) as Philosopher[]
const works = Object.values(workModules) as Work[]

// ─── Indexes ───
const philosopherById = new Map<string, Philosopher>()
const workById = new Map<string, Work>()
const philosophersBySchool = new Map<string, Philosopher[]>()
const philosophersByEra = new Map<string, Philosopher[]>()
const philosophersByRegion = new Map<string, Philosopher[]>()
const worksByAuthor = new Map<string, Work[]>()

for (const p of philosophers) {
  philosopherById.set(p.id, p)
  const e = philosophersByEra.get(p.era) ?? []
  e.push(p)
  philosophersByEra.set(p.era, e)
  for (const s of p.schools) {
    const arr = philosophersBySchool.get(s) ?? []
    arr.push(p)
    philosophersBySchool.set(s, arr)
  }
  if (p.region) {
    const r = philosophersByRegion.get(p.region) ?? []
    r.push(p)
    philosophersByRegion.set(p.region, r)
  }
}

for (const w of works) {
  workById.set(w.id, w)
  const arr = worksByAuthor.get(w.author_id) ?? []
  arr.push(w)
  worksByAuthor.set(w.author_id, arr)
}

// ─── Search index ───
interface SearchEntry {
  type: 'philosopher' | 'work' | 'idea'
  id: string
  text: string
  url: string
}
let searchIndex: SearchEntry[] | null = null

function buildSearchIndex(): SearchEntry[] {
  if (searchIndex) return searchIndex
  searchIndex = []
  for (const p of philosophers) {
    searchIndex.push({ type: 'philosopher', id: p.id, text: p.name + ' ' + (p.name_original ?? '') + ' ' + (p.aliases?.join(' ') ?? ''), url: `/philosopher/${p.id}` })
    searchIndex.push({ type: 'philosopher', id: p.id, text: p.intro, url: `/philosopher/${p.id}` })
    for (const idea of p.main_ideas) {
      searchIndex.push({ type: 'idea', id: p.id, text: idea.term + ' ' + (idea.term_original ?? '') + ' ' + idea.summary, url: `/philosopher/${p.id}` })
    }
  }
  for (const w of works) {
    searchIndex.push({ type: 'work', id: w.id, text: w.title + ' ' + (w.title_original ?? '') + ' ' + w.summary, url: `/work/${w.id}` })
  }
  return searchIndex
}

// ─── Public API ───
export function getAllPhilosophers(): Philosopher[] { return philosophers }
export function getThinkers(): Philosopher[] { return philosophers.filter(p => !p.type || p.type === 'philosopher') }
export function getWriters(): Philosopher[] { return philosophers.filter(p => p.type === 'writer') }
export function getPhilosopher(id: string): Philosopher | undefined { return philosopherById.get(id) }
export function getPhilosophersBySchool(key: string): Philosopher[] { return philosophersBySchool.get(key) ?? [] }
export function getPhilosophersByEra(key: string): Philosopher[] { return philosophersByEra.get(key) ?? [] }
export function getPhilosophersByRegion(key: string): Philosopher[] { return philosophersByRegion.get(key) ?? [] }

export function getAllWorks(): Work[] { return works }
export function getWork(id: string): Work | undefined { return workById.get(id) }
export function getWorksByAuthor(authorId: string): Work[] { return worksByAuthor.get(authorId) ?? [] }

export function search(query: string, limit = 20): SearchEntry[] {
  if (!query.trim()) return []
  const terms = query.toLowerCase().split(/\s+/)
  const idx = buildSearchIndex()
  const scored = idx.map(entry => {
    const text = entry.text.toLowerCase()
    let score = 0
    for (const t of terms) {
      if (text.includes(t)) score += 1
      if (text.startsWith(t)) score += 2
    }
    return { entry, score }
  })
  return scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(s => s.entry)
}

// Taxonomy — import JSON directly (Vite handles this)
import erasRaw from '../../data/taxonomy/eras.json'
import schoolsRaw from '../../data/taxonomy/schools.json'
import regionsRaw from '../../data/taxonomy/regions.json'
import siteConfigRaw from '../../data/site-config.json'
import referencesRaw from '../../data/references.json'

export const eras: TaxonomyEntry[] = erasRaw as TaxonomyEntry[]
export const schools: TaxonomyEntry[] = schoolsRaw as TaxonomyEntry[]
export const regions: TaxonomyEntry[] = regionsRaw as TaxonomyEntry[]
export const siteConfig: SiteConfig = siteConfigRaw as SiteConfig
export const referenceCategories: ReferenceCategory[] = (referencesRaw as any).categories

export const eraMap = new Map(eras.map(e => [e.key, e]))
export const schoolMap = new Map(schools.map(s => [s.key, s]))
export const regionMap = new Map(regions.map(r => [r.key, r]))
export const referenceMap = new Map(referenceCategories.map(c => [c.key, c]))
