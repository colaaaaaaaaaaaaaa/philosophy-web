<script setup lang="ts">
import { ref } from 'vue'
import type { Idea } from '../../types'
import MarkdownContent from '../shared/MarkdownContent.vue'

defineProps<{ idea: Idea }>()
const open = ref(false)
</script>

<template>
  <div :class="['idea-card', { open }]">
    <button class="idea-header" @click="open = !open">
      <div class="idea-left">
        <span class="idea-term">{{ idea.term }}</span>
        <span class="idea-original" v-if="idea.term_original">{{ idea.term_original }}</span>
      </div>
      <div class="idea-summary">{{ idea.summary }}</div>
      <span class="idea-chevron" :class="{ open }">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
      </span>
    </button>
    <div class="idea-body" v-if="open && idea.detail">
      <MarkdownContent :content="idea.detail" />
    </div>
  </div>
</template>

<style scoped>
.idea-card {
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-out);
}

.idea-card:hover { border-color: var(--color-accent-soft); }
.idea-card.open { border-color: var(--color-accent-soft); box-shadow: var(--shadow-sm); }

.idea-header {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-lg);
  text-align: left;
}

.idea-left {
  flex-shrink: 0;
  min-width: 110px;
}

.idea-term {
  display: block;
  font-family: var(--font-serif);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
}

.idea-original {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  font-style: italic;
}

.idea-summary {
  flex: 1;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.7;
}

.idea-chevron {
  flex-shrink: 0;
  color: var(--color-text-faint);
  margin-top: 4px;
  transition: transform var(--duration-normal) var(--ease-out);
}

.idea-chevron.open { transform: rotate(180deg); color: var(--color-accent); }

.idea-body {
  padding: 0 var(--space-lg) var(--space-lg);
  padding-left: calc(110px + var(--space-lg) + var(--space-md));
  font-size: var(--text-sm);
  line-height: 1.8;
  color: var(--color-text);
  animation: fadeSlide var(--duration-normal) var(--ease-out);
}

@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (max-width: 640px) {
  .idea-header { flex-direction: column; gap: var(--space-sm); }
  .idea-left { min-width: auto; }
  .idea-body { padding-left: var(--space-lg); }
}
</style>
