<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { search } from '../data'

const route = useRoute()
const router = useRouter()
const query = ref((route.query.q as string) || '')

watch(() => route.query.q, v => { query.value = (v as string) || '' })

const results = computed(() => search(query.value))

function doSearch() {
  router.replace({ name: 'search', query: { q: query.value || undefined } })
}

const typeLabels: Record<string, string> = {
  philosopher: '哲学家',
  work: '著作',
  idea: '概念',
}
</script>

<template>
  <div class="search-page container">
    <div class="search-box">
      <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
      </svg>
      <input
        v-model="query"
        type="text"
        placeholder="搜索哲学家、著作、概念…"
        @keyup.enter="doSearch"
        class="search-input"
        autofocus
      />
    </div>

    <div v-if="results.length" class="results">
      <p class="hint">{{ results.length }} 条结果</p>
      <div class="list">
        <router-link v-for="r in results" :key="`${r.type}-${r.id}`" :to="r.url" class="item">
          <span :class="['tag', r.type]">{{ typeLabels[r.type] || r.type }}</span>
          <span class="text">{{ r.text.slice(0, 180) }}</span>
        </router-link>
      </div>
    </div>

    <div v-else-if="query.trim()" class="results">
      <p class="hint">没有找到相关结果</p>
    </div>

    <div v-else class="empty-hint">
      <p>输入关键词，搜索你感兴趣的哲学家、著作或概念</p>
    </div>
  </div>
</template>

<style scoped>
.search-page { padding-top: var(--space-xl); }

.search-box {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-lg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  margin-bottom: var(--space-xl);
  transition: all var(--duration-fast) var(--ease-out);
  box-shadow: var(--shadow-xs);
}

.search-box:focus-within {
  border-color: var(--color-accent-soft);
  box-shadow: var(--shadow-sm);
}

.search-icon { flex-shrink: 0; color: var(--color-text-faint); }

.search-input {
  width: 100%;
  padding: var(--space-xs) 0;
  border: none;
  background: none;
  outline: none;
  font-size: var(--text-lg);
  color: var(--color-text);
}

.search-input::placeholder { color: var(--color-text-faint); }

.hint {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background var(--duration-fast);
}

.item:hover { background: var(--color-bg-alt); }

.tag {
  flex-shrink: 0;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-weight: 500;
  letter-spacing: 0.03em;
}

.tag.philosopher { background: var(--color-accent-bg); color: var(--color-accent); }
.tag.work { background: #f0ebe0; color: #7b6e4e; }
.tag.idea { background: #e8e4f0; color: #5b4a7b; }

[data-theme='dark'] .tag.work { background: #2a2520; color: #b89e6e; }
[data-theme='dark'] .tag.idea { background: #252030; color: #8b7aab; }

.text {
  font-size: var(--text-sm);
  color: var(--color-text);
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.empty-hint {
  text-align: center;
  padding: var(--space-3xl) 0;
  color: var(--color-text-faint);
  font-size: var(--text-sm);
}
</style>
