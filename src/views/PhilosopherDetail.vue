<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPhilosopher, getAllPhilosophers, eraMap, schoolMap, getAllWorks } from '../data'
import type { Work } from '../types'
import IdeaCard from '../components/idea/IdeaCard.vue'
import PhilosopherCard from '../components/philosopher/PhilosopherCard.vue'
import ReferenceSection from '../components/shared/ReferenceSection.vue'

const route = useRoute()
const id = computed(() => route.params.id as string)
const philosopher = computed(() => getPhilosopher(id.value))
const works = computed(() => {
  if (!philosopher.value) return [] as { work: Work; relation: string }[]
  return (philosopher.value.representative_works || [])
    .map(ref => ({ work: getAllWorks().find(w => w.id === ref.id)!, relation: ref.relation }))
    .filter(x => x.work)
})

const relatedPhilosophers = computed(() => {
  if (!philosopher.value) return []
  const seen = new Set([philosopher.value.id])
  return getAllPhilosophers()
    .filter(p => !seen.has(p.id) && p.schools.some(s => philosopher.value!.schools.includes(s)))
    .slice(0, 4)
})

function typeLabel(t: string) {
  const m: Record<string, string> = { book: '书籍', essay: '随笔', letter: '书信', lecture: '讲座', other: '其他' }
  return m[t] ?? t
}
</script>

<template>
  <div class="detail container" v-if="philosopher">
    <!-- Bio Header -->
    <header class="bio">
      <div class="bio-avatar" v-if="philosopher.avatar">
        <img :src="philosopher.avatar" :alt="philosopher.name" />
      </div>
      <div class="bio-avatar bio-avatar--placeholder" v-else>
        {{ philosopher.name[0] }}
      </div>
      <div class="bio-info">
        <h1>{{ philosopher.name }}</h1>
        <p class="bio-original" v-if="philosopher.name_original">{{ philosopher.name_original }}</p>
        <p class="bio-dates">
          {{ philosopher.birth }} — {{ philosopher.death }}
          <span v-if="philosopher.nationality"> · {{ philosopher.nationality }}</span>
        </p>
        <div class="bio-tags">
          <span class="bio-era" v-if="eraMap.get(philosopher.era)">{{ eraMap.get(philosopher.era)!.label }}</span>
          <router-link
            v-for="s in philosopher.schools"
            :key="s"
            :to="`/school/${s}`"
            class="bio-school"
          >{{ schoolMap.get(s)?.label ?? s }}</router-link>
        </div>
      </div>
    </header>

    <!-- Intro -->
    <section class="sec">
      <h2 class="section-title">简介</h2>
      <p class="intro">{{ philosopher.intro }}</p>
    </section>

    <!-- Ideas -->
    <section class="sec" v-if="philosopher.main_ideas.length">
      <h2 class="section-title">核心思想</h2>
      <div class="ideas-list">
        <IdeaCard v-for="idea in philosopher.main_ideas" :key="idea.id" :idea="idea" />
      </div>
    </section>

    <!-- Works -->
    <section class="sec" v-if="works.length">
      <h2 class="section-title">代表著作</h2>
      <div class="works-list">
        <router-link v-for="{ work, relation } in works" :key="work.id" :to="`/work/${work.id}`" class="work-card">
          <div class="work-info">
            <h3>{{ work.title }}</h3>
            <p class="work-original" v-if="work.title_original">{{ work.title_original }}</p>
            <p class="work-meta">
              <span v-if="work.year">{{ work.year }}</span>
              <span v-if="work.year"> · </span>
              <span>{{ typeLabel(work.type) }}</span>
              <span v-if="relation === 'primary'" class="work-badge">代表作</span>
            </p>
          </div>
          <p class="work-desc">{{ work.summary.slice(0, 120) }}…</p>
        </router-link>
      </div>
    </section>

    <!-- Related -->
    <section class="sec" v-if="relatedPhilosophers.length">
      <h2 class="section-title">相关思想家</h2>
      <div class="related-grid">
        <PhilosopherCard v-for="p in relatedPhilosophers" :key="p.id" :philosopher="p" />
      </div>
    </section>

    <ReferenceSection :schools="philosopher.schools" />
  </div>

  <div class="not-found container" v-else>
    <h2>未找到该哲学家</h2>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<style scoped>
.detail { padding-top: var(--space-xl); }

/* ── Bio ── */
.bio {
  display: flex;
  gap: var(--space-lg);
  align-items: center;
  margin-bottom: var(--space-2xl);
  padding-bottom: var(--space-xl);
  border-bottom: 1px solid var(--color-border);
}

.bio-avatar {
  width: 120px; height: 120px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--color-bg-alt);
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.bio-avatar img {
  width: 100%; height: 100%; object-fit: cover;
}

.bio-avatar--placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 3rem;
  color: var(--color-accent);
  background: var(--color-accent-bg);
}

.bio-info h1 {
  font-family: var(--font-serif);
  font-size: var(--text-3xl);
  font-weight: 700;
}

.bio-original {
  font-size: var(--text-sm);
  color: var(--color-text-faint);
  font-style: italic;
  margin-top: var(--space-2xs);
}

.bio-dates {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin: var(--space-xs) 0 var(--space-sm);
}

.bio-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  align-items: center;
}

.bio-era {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  padding: 2px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
}

.bio-school {
  font-size: var(--text-xs);
  color: var(--color-accent);
  background: var(--color-accent-bg);
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-weight: 500;
  transition: all var(--duration-fast);
}

.bio-school:hover { background: var(--color-accent); color: #fff; }

/* ── Sections ── */
.sec { margin-bottom: var(--space-2xl); }

.intro {
  font-size: var(--text-lg);
  line-height: var(--leading-loose);
  color: var(--color-text);
}

/* ── Ideas ── */
.ideas-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

/* ── Works ── */
.works-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.work-card {
  display: flex;
  justify-content: space-between;
  gap: var(--space-lg);
  padding: var(--space-lg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  text-decoration: none;
  transition: all var(--duration-normal) var(--ease-out);
}

.work-card:hover {
  border-color: var(--color-accent-soft);
  box-shadow: var(--shadow-sm);
  transform: translateX(4px);
}

.work-info {
  flex-shrink: 0;
  min-width: 160px;
}

.work-info h3 {
  font-size: var(--text-base);
  color: var(--color-text);
}

.work-original {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  font-style: italic;
}

.work-meta {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: var(--space-2xs);
}

.work-badge {
  display: inline-block;
  margin-left: var(--space-2xs);
  padding: 1px 6px;
  background: var(--color-accent);
  color: #fff;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 500;
}

.work-desc {
  flex: 1; min-width: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.7;
}

/* ── Related ── */
.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: var(--space-md);
}

.not-found {
  text-align: center;
  padding: var(--space-3xl);
}

@media (max-width: 640px) {
  .bio { flex-direction: column; text-align: center; }
  .bio-tags { justify-content: center; }
  .work-card { flex-direction: column; gap: var(--space-sm); }
  .work-info { min-width: auto; }
  .related-grid { grid-template-columns: 1fr; }
}
</style>
