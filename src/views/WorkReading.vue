<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getWork, getPhilosopher } from '../data'
import ExcerptBlock from '../components/work/ExcerptBlock.vue'

const route = useRoute()
const id = computed(() => route.params.id as string)
const work = computed(() => getWork(id.value))
const author = computed(() => work.value ? getPhilosopher(work.value.author_id) : undefined)

function typeLabel(t: string) {
  const m: Record<string, string> = { book: '书籍', essay: '随笔', letter: '书信', lecture: '讲座', other: '其他' }
  return m[t] ?? t
}
</script>

<template>
  <div class="work-page container" v-if="work">
    <header class="work-header">
      <router-link v-if="author" :to="`/philosopher/${author.id}`" class="back-link">
        <span class="back-arrow">←</span> {{ author.name }}
      </router-link>

      <h1>{{ work.title }}</h1>
      <p class="work-original" v-if="work.title_original">{{ work.title_original }}</p>

      <div class="work-meta">
        <span v-if="work.year">{{ work.year }}</span>
        <span class="meta-dot" v-if="work.year">·</span>
        <span>{{ typeLabel(work.type) }}</span>
      </div>

      <div class="theme-tags" v-if="work.key_themes.length">
        <span v-for="t in work.key_themes" :key="t" class="theme-tag">{{ t }}</span>
      </div>
    </header>

    <section class="sec">
      <h2 class="section-title">内容概要</h2>
      <p class="summary">{{ work.summary }}</p>
    </section>

    <section class="sec" v-if="work.translations?.length">
      <h2 class="section-title">中文译介</h2>
      <div class="tl-list">
        <div v-for="t in work.translations" :key="t.translator" class="tl-item">
          <span class="tl-name">{{ t.translator }} 译</span>
          <span class="tl-meta">{{ t.publisher }} · {{ t.year }}</span>
          <span class="tl-note" v-if="t.notes">{{ t.notes }}</span>
        </div>
      </div>
    </section>

    <section class="sec" v-if="work.excerpts.length">
      <h2 class="section-title">精选选段</h2>
      <ExcerptBlock v-for="e in work.excerpts" :key="e.id" :excerpt="e" />
    </section>
  </div>

  <div class="not-found container" v-else>
    <h2>未找到该著作</h2>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<style scoped>
.work-page { padding-top: var(--space-xl); }

/* ── Header ── */
.work-header {
  margin-bottom: var(--space-2xl);
  padding-bottom: var(--space-xl);
  border-bottom: 1px solid var(--color-border);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
  transition: color var(--duration-fast);
}

.back-link:hover { color: var(--color-accent); }

.back-arrow { font-size: 0.9em; }

.work-header h1 {
  font-family: var(--font-serif);
  font-size: var(--text-3xl);
  font-weight: 700;
  margin-bottom: var(--space-2xs);
}

.work-original {
  font-size: var(--text-sm);
  color: var(--color-text-faint);
  font-style: italic;
  margin-bottom: var(--space-sm);
}

.work-meta {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.meta-dot { margin: 0 var(--space-2xs); }

/* ── Theme tags ── */
.theme-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs);
}

.theme-tag {
  font-size: 11px;
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-weight: 500;
}

/* ── Sections ── */
.sec { margin-bottom: var(--space-2xl); }

.summary {
  font-size: var(--text-lg);
  line-height: var(--leading-loose);
  color: var(--color-text);
}

/* ── Translation ── */
.tl-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.tl-item {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
}

.tl-name { font-weight: 500; color: var(--color-text); }
.tl-meta { color: var(--color-text-muted); }
.tl-note { color: var(--color-text-faint); font-style: italic; }

.not-found {
  text-align: center;
  padding: var(--space-3xl);
}

@media (max-width: 640px) {
  .work-header h1 { font-size: var(--text-2xl); }
  .tl-item { flex-direction: column; gap: 2px; }
}
</style>
