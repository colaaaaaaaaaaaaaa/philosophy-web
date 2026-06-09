<script setup lang="ts">
defineProps<{ label: string; active?: boolean; to?: string }>()
</script>

<template>
  <component
    :is="to ? 'router-link' : 'span'"
    :to="to"
    :class="['badge', { active, link: !!to }]"
  >
    {{ label }}
  </component>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 400;
  border: 1px solid var(--color-card-border);
  background: var(--color-card-bg);
  color: var(--color-text-muted);
  transition: all var(--duration-fast) var(--ease-out);
  letter-spacing: 0.01em;
}

.badge.active {
  background: var(--color-accent);
  color: #fff;
  border-color: var(--color-accent);
  font-weight: 500;
}

.badge.link:hover {
  border-color: var(--color-accent-soft);
  color: var(--color-accent);
  background: var(--color-accent-bg);
  transform: translateY(-1px);
}
</style>
