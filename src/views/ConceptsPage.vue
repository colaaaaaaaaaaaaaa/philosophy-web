<script setup lang="ts">
import { computed, ref } from 'vue'
import { getAllPhilosophers, schoolMap } from '../data'

const all = getAllPhilosophers()
const filter = ref('')

// Extract all ideas grouped by philosopher
const entries = computed(() => {
  return all
    .filter(p => p.main_ideas.length > 0)
    .flatMap(p => p.main_ideas.map(idea => ({
      ...idea,
      philosopher_name: p.name,
      philosopher_id: p.id,
      schools: p.schools,
    })))
    .filter(e => {
      if (!filter.value.trim()) return true
      const q = filter.value.toLowerCase()
      return e.term.includes(q) || e.summary.includes(q) || e.philosopher_name.includes(q)
    })
})
</script>

<template>
  <div class="concepts-page container">
    <h1>哲学概念</h1>
    <p class="sub">共 {{ entries.length }} 个核心概念</p>

    <div class="search-box">
      <input
        v-model="filter"
        type="text"
        placeholder="筛选概念…"
        class="filter-input"
      />
    </div>

    <div class="concept-grid">
      <router-link
        v-for="e in entries"
        :key="e.id"
        :to="`/philosopher/${e.philosopher_id}`"
        class="concept-card"
      >
        <div class="concept-term">
          {{ e.term }}
          <span class="concept-original" v-if="e.term_original">{{ e.term_original }}</span>
        </div>
        <p class="concept-summary">{{ e.summary }}</p>
        <div class="concept-meta">
          <span class="concept-author">{{ e.philosopher_name }}</span>
          <span
            v-for="s in e.schools.slice(0, 2)"
            :key="s"
            class="concept-school"
          >{{ schoolMap.get(s)?.label ?? s }}</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.concepts-page { padding-top: var(--space-xl); }

.concepts-page h1 {
  font-family: var(--font-serif);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.sub {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

.search-box { margin-bottom: var(--space-xl); }

.filter-input {
  width: 100%;
  padding: var(--space-sm) var(--space-md);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  font-size: var(--text-base);
  color: var(--color-text);
  outline: none;
  transition: border-color var(--duration-fast);
}

.filter-input:focus { border-color: var(--color-accent-soft); }

.concept-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: var(--space-md);
}

.concept-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-lg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--duration-normal) var(--ease-out);
}

.concept-card:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.concept-term {
  font-family: var(--font-serif);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-accent);
  display: flex;
  align-items: baseline;
  gap: var(--space-xs);
}

.concept-original {
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--color-text-faint);
  font-style: italic;
}

.concept-summary {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.7;
  flex: 1;
}

.concept-meta {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding-top: var(--space-xs);
  border-top: 1px solid var(--color-card-border);
}

.concept-author {
  font-size: var(--text-xs);
  color: var(--color-text);
  font-weight: 500;
}

.concept-school {
  font-size: 11px;
  padding: 1px 8px;
  border-radius: var(--radius-full);
  background: var(--color-accent-bg);
  color: var(--color-accent);
}

@media (max-width: 640px) {
  .concept-grid { grid-template-columns: 1fr; }
}
</style>
