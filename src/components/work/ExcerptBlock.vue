<script setup lang="ts">
import { computed } from 'vue'
import type { Excerpt } from '../../types'

const props = defineProps<{ excerpt: Excerpt }>()

const highlightedText = computed(() => {
  if (!props.excerpt.highlight_sentences?.length) return props.excerpt.text
  let html = props.excerpt.text
  for (const s of props.excerpt.highlight_sentences) {
    html = html.replace(s, `<mark>${s}</mark>`)
  }
  return html
})
</script>

<template>
  <div class="excerpt">
    <div class="excerpt-head">
      <h4 class="excerpt-chapter">{{ excerpt.chapter }}</h4>
      <p class="excerpt-context" v-if="excerpt.context">{{ excerpt.context }}</p>
    </div>

    <blockquote class="reading-text excerpt-text" v-html="highlightedText"></blockquote>

    <details v-if="excerpt.text_original" class="excerpt-original">
      <summary>查看原文</summary>
      <p class="original-text">{{ excerpt.text_original }}</p>
    </details>

    <p class="excerpt-note" v-if="excerpt.translator_notes">{{ excerpt.translator_notes }}</p>
  </div>
</template>

<style scoped>
.excerpt {
  margin-bottom: var(--space-2xl);
  padding: var(--space-lg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.excerpt-head {
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--color-card-border);
}

.excerpt-chapter {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: var(--space-2xs);
}

.excerpt-context {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-style: italic;
  line-height: 1.7;
}

.excerpt-text {
  margin: var(--space-lg) 0;
  padding: 0;
  border: none;
  background: none;
  font-style: normal;
  color: var(--color-text);
}

.excerpt-original {
  margin-top: var(--space-md);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  cursor: pointer;
}

.excerpt-original summary {
  font-size: var(--text-xs);
  color: var(--color-accent-soft);
  margin-bottom: var(--space-sm);
  font-weight: 500;
}

.original-text {
  font-style: italic;
  line-height: 1.8;
  color: var(--color-text-muted);
}

.excerpt-note {
  margin-top: var(--space-sm);
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  font-style: italic;
}
</style>
