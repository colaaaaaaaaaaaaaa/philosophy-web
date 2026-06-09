<script setup lang="ts">
import { computed } from 'vue'
import { referenceCategories } from '../../data'

const props = defineProps<{ schools?: string[]; showAll?: boolean }>()

const categories = computed(() => {
  if (props.showAll || !props.schools?.length) return referenceCategories
  const keys = new Set(props.schools)
  return referenceCategories.filter(c => keys.has(c.key))
})
</script>

<template>
  <section class="ref-section" v-if="categories.length">
    <h2 class="section-title">参考资料</h2>
    <div class="ref-list">
      <div v-for="cat in categories" :key="cat.key" class="ref-cat">
        <h3 class="ref-cat-title">{{ cat.label }}</h3>
        <ul class="ref-links">
          <li v-for="link in cat.links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener" class="ref-link">
              <span class="ref-label">{{ link.label }}</span>
              <span class="ref-desc">{{ link.desc }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ref-section {
  margin-top: var(--space-2xl);
  padding-top: var(--space-xl);
  border-top: 1px solid var(--color-border);
}

.ref-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.ref-cat-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: var(--space-sm);
  letter-spacing: 0.04em;
}

.ref-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ref-link {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background var(--duration-fast);
}

.ref-link:hover {
  background: var(--color-bg-alt);
}

.ref-label {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  min-width: 0;
}

.ref-desc {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 640px) {
  .ref-link {
    flex-direction: column;
    gap: 1px;
  }

  .ref-desc {
    white-space: normal;
  }
}
</style>
