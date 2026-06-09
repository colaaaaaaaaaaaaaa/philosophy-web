<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'

const theme = ref('sepia')

function setTheme(t: string) {
  theme.value = t
  localStorage.setItem('theme', t)
  applyTheme(t)
}

function applyTheme(t: string) {
  if (t === 'sepia') {
    document.documentElement.removeAttribute('data-theme')
  } else {
    document.documentElement.setAttribute('data-theme', t)
  }
}

onMounted(() => {
  const saved = localStorage.getItem('theme') || 'sepia'
  theme.value = saved
  applyTheme(saved)
})
</script>

<template>
  <div class="app-shell">
    <AppHeader :theme="theme" @set-theme="setTheme" />
    <main class="main">
      <router-view v-slot="{ Component, route }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  padding-top: calc(var(--header-height) + var(--space-lg));
}
</style>
