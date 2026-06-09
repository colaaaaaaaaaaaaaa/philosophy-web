<script setup lang="ts">
import { ref, computed } from 'vue'
import { getThinkers, getWriters, eras, schools, siteConfig } from '../data'
import PhilosopherCard from '../components/philosopher/PhilosopherCard.vue'
import ReferenceSection from '../components/shared/ReferenceSection.vue'

const tab = ref<'thinkers' | 'writers'>('thinkers')
const thinkers = getThinkers()
const writers = getWriters()
const current = computed(() => tab.value === 'thinkers' ? thinkers : writers)
const eraCounts = computed(() =>
  eras.map(e => ({ ...e, count: thinkers.filter(p => p.era === e.key).length })).filter(e => e.count > 0)
)
const schoolCounts = computed(() =>
  schools.map(s => ({ ...s, count: thinkers.filter(p => p.schools.includes(s.key)).length })).filter(s => s.count > 0)
)
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1>{{ siteConfig.title }}</h1>
      <p class="hero-sub">{{ siteConfig.subtitle }}</p>
      <div class="hero-line"></div>
    </section>

    <section class="filters">
      <div class="filter-row">
        <span class="filter-label">时代</span>
        <div class="filter-chips">
          <router-link
            v-for="e in eraCounts"
            :key="e.key"
            :to="`/era/${e.key}`"
            class="chip"
          >{{ e.label }}<span class="chip-count">{{ e.count }}</span></router-link>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">学派</span>
        <div class="filter-chips">
          <router-link
            v-for="s in schoolCounts.slice(0, 12)"
            :key="s.key"
            :to="`/school/${s.key}`"
            class="chip"
          >{{ s.label }}<span class="chip-count">{{ s.count }}</span></router-link>
          <router-link
            v-if="schoolCounts.length > 12"
            to="/school/existentialism"
            class="chip chip-more"
          >更多…</router-link>
        </div>
      </div>
    </section>

    <div class="tabs">
      <button :class="['tab', { active: tab === 'thinkers' }]" @click="tab = 'thinkers'">
        思想家 · {{ thinkers.length }}
      </button>
      <button :class="['tab', { active: tab === 'writers' }]" @click="tab = 'writers'">
        文学家 · {{ writers.length }}
      </button>
    </div>

    <section class="section">
      <div class="philosopher-grid">
        <PhilosopherCard v-for="p in current" :key="p.id" :philosopher="p" />
      </div>
    </section>

    <ReferenceSection :show-all="true" />
  </div>
</template>

<style scoped>
.home {
  max-width: var(--max-width-content);
  margin: 0 auto;
  padding: 0 var(--space-lg) var(--space-3xl);
}

.hero {
  text-align: center;
  padding: var(--space-2xl) 0 var(--space-xl);
}

.hero h1 {
  font-family: var(--font-serif);
  font-size: var(--text-3xl);
  font-weight: 700;
  letter-spacing: var(--tracking-wider);
  margin-bottom: var(--space-sm);
  color: var(--color-text);
}

.hero-sub {
  font-size: var(--text-base);
  color: var(--color-text-muted);
  font-weight: 300;
  letter-spacing: 0.03em;
}

.hero-line {
  width: 32px;
  height: 2px;
  background: var(--color-accent-soft);
  margin: var(--space-lg) auto 0;
  border-radius: 1px;
}

/* ── Filters ── */
.filters {
  margin-bottom: var(--space-xl);
  padding: var(--space-md) 0;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.filter-row {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
}

.filter-row:last-child { margin-bottom: 0; }

.filter-label {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  flex-shrink: 0;
  width: 36px;
  letter-spacing: 0.05em;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-decoration: none;
  border: 1px solid var(--color-card-border);
  transition: all var(--duration-fast) var(--ease-out);
}

.chip:hover {
  border-color: var(--color-accent-soft);
  color: var(--color-accent);
}

.chip-count {
  color: var(--color-text-faint);
  font-size: 0.7rem;
}

.chip-more {
  border-style: dashed;
}

/* ── Tabs ── */
.tabs {
  display: flex;
  gap: 0;
  margin-bottom: var(--space-xl);
  border-bottom: 2px solid var(--color-border);
}

.tab {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-muted);
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all var(--duration-fast);
  letter-spacing: 0.03em;
}

.tab.active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

/* ── Philosophers ── */
.section { margin-bottom: var(--space-2xl); }

.philosopher-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: var(--space-md);
}

@media (max-width: 768px) {
  .hero { padding: var(--space-xl) 0 var(--space-lg); }
  .hero h1 { font-size: var(--text-2xl); }
  .philosopher-grid { grid-template-columns: 1fr; }
}
</style>
