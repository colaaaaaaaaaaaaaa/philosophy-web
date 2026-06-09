<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPhilosophersByEra, getPhilosophersBySchool, getPhilosophersByRegion, eraMap, schoolMap, regionMap, schools } from '../data'
import type { Philosopher } from '../types'
import PhilosopherCard from '../components/philosopher/PhilosopherCard.vue'

const props = defineProps<{ category: 'era' | 'school' | 'region' }>()
const route = useRoute()
const key = computed(() => route.params.key as string)

const label = computed(() => {
  if (props.category === 'era') return eraMap.get(key.value)?.label ?? key.value
  if (props.category === 'school') return schoolMap.get(key.value)?.label ?? key.value
  return regionMap.get(key.value)?.label ?? key.value
})

const philosophers = computed<Philosopher[]>(() => {
  if (props.category === 'era') return getPhilosophersByEra(key.value)
  if (props.category === 'school') return getPhilosophersBySchool(key.value)
  return getPhilosophersByRegion(key.value)
})

const relatedSchools = computed(() => {
  if (props.category === 'school') return []
  const keys = new Set(philosophers.value.flatMap(p => p.schools))
  return schools.filter(s => keys.has(s.key)).map(s => ({
    ...s,
    count: getPhilosophersBySchool(s.key).filter(p => props.category === 'era' ? p.era === key.value : true).length
  }))
})
</script>

<template>
  <div class="cat-page container">
    <header class="cat-head">
      <h1>{{ label }}</h1>
      <p>{{ philosophers.length }} 位哲学家</p>
    </header>

    <div class="cat-layout">
      <aside class="sidebar" v-if="relatedSchools.length">
        <h3>学派</h3>
        <div class="sidebar-list">
          <router-link
            v-for="s in relatedSchools"
            :key="s.key"
            :to="`/school/${s.key}`"
            class="sidebar-link"
          >
            {{ s.label }}
            <span class="sidebar-count">{{ s.count }}</span>
          </router-link>
        </div>
      </aside>

      <div class="main">
        <div class="grid" v-if="philosophers.length">
          <PhilosopherCard v-for="p in philosophers" :key="p.id" :philosopher="p" />
        </div>
        <p class="empty" v-else>暂无收录的哲学家。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cat-page { padding-top: var(--space-xl); }

.cat-head {
  margin-bottom: var(--space-xl);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.cat-head h1 {
  font-family: var(--font-serif);
  font-size: var(--text-2xl);
  font-weight: 700;
  margin-bottom: var(--space-2xs);
}

.cat-head p {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.cat-layout {
  display: flex;
  gap: var(--space-xl);
}

.sidebar {
  flex-shrink: 0;
  width: 160px;
}

.sidebar h3 {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-sm);
}

.sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  text-decoration: none;
  transition: all var(--duration-fast);
}

.sidebar-link:hover {
  background: var(--color-bg-alt);
  color: var(--color-text);
}

.sidebar-link.router-link-exact-active {
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-weight: 500;
}

.sidebar-count {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

.main { flex: 1; min-width: 0; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: var(--space-md);
}

.empty {
  color: var(--color-text-muted);
  text-align: center;
  padding: var(--space-3xl);
}

@media (max-width: 768px) {
  .cat-layout { flex-direction: column; }
  .sidebar { width: 100%; }
  .sidebar-list { flex-direction: row; flex-wrap: wrap; gap: 2px; }
  .sidebar-link { padding: 4px 10px; }
  .grid { grid-template-columns: 1fr; }
}
</style>
