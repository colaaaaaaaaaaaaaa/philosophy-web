<script setup lang="ts">
import { computed } from 'vue'
import { getAllPhilosophers, eras, schools, regions } from '../data'

const props = defineProps<{ category: 'era' | 'school' | 'region' }>()

const all = getAllPhilosophers()

const title = props.category === 'era' ? '时代' : props.category === 'school' ? '学派' : '地区'
const isEra = props.category === 'era'
const isRegion = props.category === 'region'

const items = computed(() => {
  if (isEra) {
    return eras
      .filter(e => all.some(p => p.era === e.key))
      .map(e => ({
        key: e.key, label: e.label, desc: e.description,
        count: all.filter(p => p.era === e.key).length,
        route: `/era/${e.key}`,
      }))
  }
  if (isRegion) {
    return regions
      .filter(r => all.some(p => p.region === r.key))
      .map(r => ({
        key: r.key, label: r.label, desc: '',
        count: all.filter(p => p.region === r.key).length,
        route: `/region/${r.key}`,
      }))
      .sort((a, b) => b.count - a.count)
  }
  return schools
    .filter(s => all.some(p => p.schools.includes(s.key)))
    .map(s => ({
      key: s.key, label: s.label, desc: s.description,
      count: all.filter(p => p.schools.includes(s.key)).length,
      route: `/school/${s.key}`,
    }))
    .sort((a, b) => b.count - a.count)
})
</script>

<template>
  <div class="list-page container">
    <h1>{{ title }}</h1>
    <p class="sub">共 {{ items.length }} 个{{ isEra ? '时代' : isRegion ? '地区' : '学派' }}</p>

    <div class="grid">
      <router-link
        v-for="item in items"
        :key="item.key"
        :to="item.route"
        class="card"
      >
        <div class="card-info">
          <h2>{{ item.label }}</h2>
          <p class="card-desc" v-if="item.desc">{{ item.desc }}</p>
        </div>
        <span class="card-count">{{ item.count }}</span>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.list-page { padding-top: var(--space-xl); }

.list-page h1 {
  font-family: var(--font-serif);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.sub {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-xl);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--space-sm);
}

.card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-lg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  text-decoration: none;
  transition: all var(--duration-fast) var(--ease-out);
}

.card:hover {
  border-color: var(--color-accent-soft);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.card-info h2 {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
}

.card-desc {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: 2px;
}

.card-count {
  font-family: var(--font-serif);
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-accent-soft);
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
