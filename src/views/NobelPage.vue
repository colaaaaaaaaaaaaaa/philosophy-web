<script setup lang="ts">
import { computed, ref } from 'vue'
import nobelRaw from '../../data/nobel-literature.json'

interface NobelLaureate {
  year: number; name: string; name_original: string; country: string; reason: string; db_id?: string
}
const laureates = nobelRaw as NobelLaureate[]

const filter = ref('')
const sort = ref<'year' | 'country'>('year')

const filtered = computed(() => {
  let list = [...laureates]
  if (filter.value.trim()) {
    const q = filter.value.toLowerCase()
    list = list.filter(l =>
      l.name.includes(q) || l.country.includes(q) || l.reason.includes(q)
    )
  }
  if (sort.value === 'country') {
    list.sort((a, b) => a.country.localeCompare(b.country, 'zh'))
  } else {
    list.sort((a, b) => b.year - a.year)
  }
  return list
})

// Group by decade
const decades = computed(() => {
  const map = new Map<number, NobelLaureate[]>()
  for (const l of filtered.value) {
    const decade = Math.floor(l.year / 10) * 10
    const arr = map.get(decade) || []
    arr.push(l)
    map.set(decade, arr)
  }
  return map
})
</script>

<template>
  <div class="nobel-page container">
    <header class="nobel-head">
      <h1>诺贝尔文学奖</h1>
      <p class="sub">1901 — 2024 · 共 {{ laureates.length }} 位获奖者</p>
      <div class="controls">
        <input v-model="filter" type="text" placeholder="筛选获奖者…" class="filter-input" />
        <div class="sort-btns">
          <button :class="{ active: sort === 'year' }" @click="sort = 'year'">按年份</button>
          <button :class="{ active: sort === 'country' }" @click="sort = 'country'">按国家</button>
        </div>
      </div>
    </header>

    <div class="list" v-if="sort === 'year'">
      <div v-for="[decade, items] in decades" :key="decade" class="decade-group">
        <h2 class="decade-title">{{ decade }}s</h2>
        <div class="laureate-grid">
          <router-link
            v-for="l in items"
            :key="`${l.year}-${l.name}`"
            :to="l.db_id ? `/philosopher/${l.db_id}` : ''"
            :class="['laureate-card', { linked: !!l.db_id }]"
            @click.prevent="!l.db_id && $event.preventDefault()"
          >
            <span class="laureate-year">{{ l.year }}</span>
            <div class="laureate-info">
              <h3>{{ l.name }}</h3>
              <p class="laureate-original">{{ l.name_original }}</p>
              <p class="laureate-reason">{{ l.reason }}</p>
            </div>
            <span class="laureate-country">{{ l.country }}</span>
          </router-link>
        </div>
      </div>
    </div>

    <div class="list" v-else>
      <div class="laureate-grid">
        <router-link
          v-for="l in filtered"
          :key="`${l.year}-${l.name}`"
          :to="l.db_id ? `/philosopher/${l.db_id}` : ''"
          :class="['laureate-card', { linked: !!l.db_id }]"
          @click.prevent="!l.db_id && $event.preventDefault()"
        >
          <span class="laureate-year">{{ l.year }}</span>
          <div class="laureate-info">
            <h3>{{ l.name }}</h3>
            <p class="laureate-original">{{ l.name_original }}</p>
            <p class="laureate-reason">{{ l.reason }}</p>
          </div>
          <span class="laureate-country">{{ l.country }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nobel-page { padding-top: var(--space-xl); }

.nobel-head {
  margin-bottom: var(--space-2xl);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.nobel-head h1 {
  font-family: var(--font-serif);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.sub {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin: var(--space-xs) 0 var(--space-lg);
}

.controls {
  display: flex;
  gap: var(--space-sm);
  align-items: center;
}

.filter-input {
  flex: 1;
  max-width: 320px;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-sm);
  background: var(--color-card-bg);
  font-size: var(--text-sm);
  color: var(--color-text);
  outline: none;
}

.filter-input:focus { border-color: var(--color-accent-soft); }

.sort-btns {
  display: flex;
  gap: 2px;
}

.sort-btns button {
  padding: var(--space-2xs) var(--space-sm);
  font-size: var(--text-xs);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  border: 1px solid var(--color-card-border);
  transition: all var(--duration-fast);
}

.sort-btns button.active {
  background: var(--color-accent);
  color: #fff;
  border-color: var(--color-accent);
}

.decade-group { margin-bottom: var(--space-xl); }

.decade-title {
  font-size: var(--text-sm);
  color: var(--color-text-faint);
  letter-spacing: 0.08em;
  margin-bottom: var(--space-sm);
  padding-left: var(--space-xs);
}

.laureate-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: var(--space-xs);
}

.laureate-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background var(--duration-fast);
  border: 1px solid transparent;
}

.laureate-card:hover {
  background: var(--color-bg-alt);
}

.laureate-card.linked {
  cursor: pointer;
}

.laureate-card.linked:hover {
  border-color: var(--color-accent-soft);
  background: var(--color-accent-bg);
}

.laureate-year {
  font-family: var(--font-serif);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-accent-soft);
  min-width: 44px;
  padding-top: 2px;
}

.laureate-info {
  flex: 1;
  min-width: 0;
}

.laureate-info h3 {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
}

.laureate-original {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  font-style: italic;
}

.laureate-reason {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  line-height: 1.5;
  margin-top: 2px;
}

.laureate-country {
  font-size: 11px;
  color: var(--color-text-faint);
  padding: 1px 8px;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-full);
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 640px) {
  .laureate-grid { grid-template-columns: 1fr; }
  .controls { flex-direction: column; align-items: stretch; }
  .filter-input { max-width: none; }
}
</style>
