<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { getAllPhilosophers } from '../../data'

defineProps<{ theme: string }>()
const emit = defineEmits<{ setTheme: [t: string] }>()

const router = useRouter()
const searchQuery = ref('')
const menuOpen = ref(false)

function randomPhilosopher() {
  const all = getAllPhilosophers()
  const p = all[Math.floor(Math.random() * all.length)]
  router.push(`/philosopher/${p.id}`)
  menuOpen.value = false
}

function doSearch() {
  if (searchQuery.value.trim()) {
    router.push({ name: 'search', query: { q: searchQuery.value.trim() } })
    menuOpen.value = false
  }
}

const themes = [
  { key: 'sepia', icon: '☀', label: '护眼' },
  { key: 'dark', icon: '☾', label: '暗色' },
]
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <router-link to="/" class="logo">
        <span class="logo-text">不尽言</span>
      </router-link>

      <nav :class="['nav', { open: menuOpen }]">
        <router-link to="/" class="nav-link" @click="menuOpen = false">首页</router-link>
        <router-link to="/era" class="nav-link" @click="menuOpen = false">时代</router-link>
        <router-link to="/school" class="nav-link" @click="menuOpen = false">学派</router-link>
        <router-link to="/concepts" class="nav-link" @click="menuOpen = false">概念</router-link>
        <router-link to="/region" class="nav-link" @click="menuOpen = false">地区</router-link>
        <router-link to="/quotes" class="nav-link" @click="menuOpen = false">名言</router-link>
        <router-link to="/game" class="nav-link" @click="menuOpen = false">游戏</router-link>
        <router-link to="/nobel" class="nav-link" @click="menuOpen = false">诺贝尔</router-link>
        <a class="nav-link" @click="randomPhilosopher" href="javascript:void(0)">随机</a>

        <div class="search-box">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索…"
            @keyup.enter="doSearch"
          />
        </div>

      </nav>

      <div class="theme-picker">
        <button
          v-for="t in themes"
          :key="t.key"
          :title="t.label"
          :class="['theme-dot', { active: theme === t.key }]"
          @click="emit('setTheme', t.key)"
        >
          {{ t.icon }}
        </button>
      </div>

      <button class="menu-btn" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? '关闭菜单' : '打开菜单'">
        <span :class="{ open: menuOpen }"></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  height: var(--header-height);
  background: color-mix(in srgb, var(--color-bg) 85%, transparent);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  max-width: var(--max-width-content);
  margin: 0 auto;
  padding: 0 var(--space-lg);
  height: 100%;
  display: flex;
  align-items: center;
}

/* ── Logo ── */
.logo {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
  text-decoration: none;
  margin-right: var(--space-xl);
  flex-shrink: 0;
}

.logo-icon {
  color: var(--color-accent);
  flex-shrink: 0;
}

.logo-text {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: var(--tracking-wider);
}

/* ── Nav ── */
.nav {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  flex: 1;
}

.nav-link {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  padding: var(--space-2xs) var(--space-xs);
  border-radius: var(--radius-sm);
  transition: color var(--duration-fast);
  font-weight: 400;
  letter-spacing: 0.02em;
}

.nav-link:hover { color: var(--color-text); }
.nav-link.router-link-exact-active {
  color: var(--color-accent);
  font-weight: 500;
}

/* ── Search ── */
.search-box {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
  flex: 1;
  max-width: 260px;
  margin-left: var(--space-md);
  padding: 6px var(--space-sm);
  border-radius: var(--radius-full);
  background: var(--color-bg-alt);
  border: 1px solid transparent;
  transition: all var(--duration-fast) var(--ease-out);
}

.search-box:focus-within {
  border-color: var(--color-border);
  background: var(--color-bg);
  box-shadow: var(--shadow-xs);
}

.search-icon {
  flex-shrink: 0;
  color: var(--color-text-faint);
}

.search-box input {
  width: 100%;
  border: none;
  background: none;
  outline: none;
  font-size: var(--text-sm);
  color: var(--color-text);
}

.search-box input::placeholder {
  color: var(--color-text-faint);
}

/* ── Theme ── */
.theme-picker {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: var(--radius-full);
  background: var(--color-bg-alt);
  flex-shrink: 0;
}

.theme-dot {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition: all var(--duration-fast) var(--ease-out);
  color: var(--color-text-muted);
}

.theme-dot:hover { color: var(--color-text); }
.theme-dot.active {
  background: var(--color-card-bg);
  box-shadow: var(--shadow-xs);
  color: var(--color-accent);
}

/* ── Mobile menu button ── */
.menu-btn {
  display: none;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  margin-left: auto;
}

.menu-btn span {
  position: relative;
  width: 20px;
  height: 1.5px;
  background: var(--color-text);
  border-radius: 1px;
  transition: all var(--duration-fast) var(--ease-out);
}

.menu-btn span::before,
.menu-btn span::after {
  content: '';
  position: absolute;
  left: 0;
  width: 20px;
  height: 1.5px;
  background: var(--color-text);
  border-radius: 1px;
  transition: all var(--duration-fast) var(--ease-out);
}

.menu-btn span::before { top: -6px; }
.menu-btn span::after  { top: 6px; }

.menu-btn span.open {
  background: transparent;
}
.menu-btn span.open::before {
  top: 0;
  transform: rotate(45deg);
}
.menu-btn span.open::after {
  top: 0;
  transform: rotate(-45deg);
}

@media (max-width: 768px) {
  .menu-btn { display: flex; }

  .nav {
    display: none;
    position: fixed;
    top: var(--header-height);
    left: 0; right: 0;
    bottom: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: var(--space-md);
    background: var(--color-bg);
    overflow-y: auto;
  }

  .nav.open { display: flex; }

  .nav-link {
    padding: var(--space-sm) var(--space-md);
    font-size: var(--text-lg);
    border-radius: var(--radius-md);
  }

  .search-box {
    margin: var(--space-md) 0;
    max-width: none;
    padding: var(--space-sm) var(--space-md);
  }
}
</style>
