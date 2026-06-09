<script setup lang="ts">
import { ref, computed } from 'vue'
import quotesRaw from '../../data/quotes.json'

interface Quote { text: string; author: string; author_id?: string; work?: string }
const quotes = quotesRaw as Quote[]
const filter = ref('')

const filtered = computed(() => {
  if (!filter.value.trim()) return quotes
  const q = filter.value.toLowerCase()
  return quotes.filter(c => c.text.includes(q) || c.author.includes(q) || (c.work && c.work.includes(q)))
})

function randomQuote() {
  const idx = Math.floor(Math.random() * quotes.length)
  filter.value = ''
  // Scroll to the random quote
  setTimeout(() => {
    const el = document.getElementById(`quote-${idx}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, 100)
}
</script>

<template>
  <div class="quotes-page container">
    <header class="head">
      <h1>名言</h1>
      <p class="sub">共 {{ quotes.length }} 条 · 穿越两千五百年的思想火花</p>
      <div class="controls">
        <input v-model="filter" type="text" placeholder="搜索名言…" class="filter-input" />
        <button class="random-btn" @click="randomQuote">随机一条</button>
      </div>
    </header>

    <div class="quotes-list">
      <div
        v-for="(q, i) in filtered"
        :key="i"
        :id="`quote-${i}`"
        class="quote-card"
      >
        <blockquote class="quote-text">"{{ q.text }}"</blockquote>
        <div class="quote-meta">
          <router-link
            v-if="q.author_id"
            :to="`/philosopher/${q.author_id}`"
            class="quote-author"
          >—— {{ q.author }}</router-link>
          <span v-else class="quote-author">—— {{ q.author }}</span>
          <span class="quote-work" v-if="q.work">《{{ q.work }}》</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quotes-page { padding-top: var(--space-xl); }

.head {
  margin-bottom: var(--space-2xl);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.head h1 {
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

.random-btn {
  padding: var(--space-xs) var(--space-md);
  font-size: var(--text-sm);
  border-radius: var(--radius-sm);
  color: var(--color-accent);
  border: 1px solid var(--color-accent-soft);
  transition: all var(--duration-fast);
}
.random-btn:hover { background: var(--color-accent-bg); }

.quotes-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.quote-card {
  padding: var(--space-lg);
  border-left: 3px solid var(--color-accent-soft);
  background: var(--color-card-bg);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  border: 1px solid var(--color-card-border);
  border-left: 3px solid var(--color-accent-soft);
}

.quote-text {
  font-family: var(--font-serif);
  font-size: var(--text-lg);
  line-height: 1.8;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
  font-style: italic;
  border: none;
  background: none;
  padding: 0;
}

.quote-meta {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
}

.quote-author {
  font-size: var(--text-sm);
  color: var(--color-accent);
  font-weight: 500;
  text-decoration: none;
  transition: opacity var(--duration-fast);
}

.quote-author:hover { opacity: 0.8; }

.quote-work {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

@media (max-width: 640px) {
  .quote-text { font-size: var(--text-base); }
  .controls { flex-direction: column; }
  .filter-input { max-width: none; }
}
</style>
