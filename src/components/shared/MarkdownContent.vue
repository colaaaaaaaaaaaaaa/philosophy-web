<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'

const props = defineProps<{ content: string }>()

const html = computed(() => {
  if (!props.content) return ''
  return marked.parse(props.content, { async: false }) as string
})
</script>

<template>
  <div class="markdown-body" v-html="html"></div>
</template>

<style>
.markdown-body p {
  margin-bottom: 0.8em;
  line-height: 1.8;
}

.markdown-body p:last-child {
  margin-bottom: 0;
}

.markdown-body ul,
.markdown-body ol {
  margin: 0.6em 0;
  padding-left: 1.5em;
}

.markdown-body li {
  margin-bottom: 0.3em;
}

.markdown-body ul li {
  list-style: disc;
}

.markdown-body ol li {
  list-style: decimal;
}

.markdown-body strong {
  color: var(--color-accent);
  font-weight: 600;
}

.markdown-body em {
  color: var(--color-text-muted);
  font-style: italic;
}
</style>
