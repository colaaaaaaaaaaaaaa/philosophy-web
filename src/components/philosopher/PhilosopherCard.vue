<script setup lang="ts">
import type { Philosopher } from '../../types'
import { schoolMap, eraMap } from '../../data'

defineProps<{ philosopher: Philosopher }>()
</script>

<template>
  <router-link :to="`/philosopher/${philosopher.id}`" class="card">
    <div class="card-top">
      <div class="card-img" v-if="philosopher.avatar">
        <img :src="philosopher.avatar" :alt="philosopher.name" loading="lazy" />
      </div>
      <div class="card-img-placeholder" v-else>
        {{ philosopher.name[0] }}
      </div>
      <div class="card-head">
        <h3 class="card-name">{{ philosopher.name }}</h3>
        <p class="card-original" v-if="philosopher.name_original">{{ philosopher.name_original }}</p>
      </div>
    </div>

    <p class="card-dates" v-if="philosopher.birth">
      <span>{{ philosopher.birth }} — {{ philosopher.death }}</span>
      <span v-if="philosopher.nationality"> · {{ philosopher.nationality }}</span>
    </p>

    <p class="card-intro">{{ philosopher.intro.slice(0, 100) }}…</p>

    <div class="card-foot">
      <span class="card-era" v-if="eraMap.get(philosopher.era)">
        {{ eraMap.get(philosopher.era)!.label }}
      </span>
      <span class="card-schools">
        <span
          v-for="s in philosopher.schools.slice(0, 2)"
          :key="s"
          class="school-tag"
        >{{ schoolMap.get(s)?.label ?? s }}</span>
      </span>
    </div>
  </router-link>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-lg);
  background: var(--color-card-bg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: all var(--duration-normal) var(--ease-out);
  box-shadow: var(--shadow-sm);
}

.card:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

/* ── Top row: avatar + name ── */
.card-top {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.card-img,
.card-img-placeholder {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-img-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-family: var(--font-serif);
  font-size: var(--text-xl);
  font-weight: 700;
}

.card-head { flex: 1; min-width: 0; }

.card-name {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
}

.card-original {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  font-style: italic;
  margin-top: 1px;
}

/* ── Dates ── */
.card-dates {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

/* ── Intro ── */
.card-intro {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Foot ── */
.card-foot {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  margin-top: auto;
  padding-top: var(--space-xs);
  border-top: 1px solid var(--color-card-border);
}

.card-era {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

.card-schools {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.school-tag {
  font-size: 11px;
  padding: 1px 8px;
  border-radius: var(--radius-full);
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-weight: 500;
}

@media (max-width: 480px) {
  .card { padding: var(--space-md); }
}
</style>
