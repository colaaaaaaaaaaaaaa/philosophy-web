<script setup lang="ts">
import { ref } from 'vue'
import quotesRaw from '../../data/quotes.json'

interface Quote { text: string; author: string; author_id?: string }

const allQuotes = (quotesRaw as Quote[]).filter(q => q.author_id && q.author_id.length > 0)

// ── Game 1: 名言猜人 ──
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const game = ref(1)
const score1 = ref(0)
const total1 = ref(0)
const currentQuote = ref(allQuotes[Math.floor(Math.random() * allQuotes.length)])
const options1 = ref<Quote[]>([])
const answered = ref(false)
const pickedId = ref('')
const streak = ref(0)

function newQuestion() {
  answered.value = false
  pickedId.value = ''
  const correct = allQuotes[Math.floor(Math.random() * allQuotes.length)]
  currentQuote.value = correct
  const others = shuffle(allQuotes.filter(q => q.author_id !== correct.author_id)).slice(0, 3)
  options1.value = shuffle([correct, ...others])
}

function guess(quote: Quote) {
  if (answered.value) return
  answered.value = true
  pickedId.value = quote.author_id || ''
  total1.value++
  if (quote.author_id === currentQuote.value.author_id) {
    score1.value++
    streak.value++
  } else {
    streak.value = 0
  }
  setTimeout(newQuestion, 1500)
}

newQuestion()

// ── Game 2: 时代排序 ──
import { getAllPhilosophers, eraMap } from '../data'

const eras_order = ['axial-age', 'medieval', 'early-modern', '19th-century', 'contemporary']
const sortPhilosophers = ref<{ id: string; name: string; era: string }[]>([])
const selectedEra = ref('')
const sortScore = ref(0)
const sortTotal = ref(0)

function newSortGame() {
  const all = getAllPhilosophers()
  const picked = shuffle(all.filter(p => eras_order.includes(p.era))).slice(0, 6)
  sortPhilosophers.value = picked.map(p => ({ id: p.id, name: p.name, era: p.era }))
  selectedEra.value = ''
  sortTotal.value = 0
  sortScore.value = 0
}
newSortGame()

function assignEra(pid: string) {
  if (!selectedEra.value) return
  const idx = sortPhilosophers.value.findIndex(p => p.id === pid)
  if (idx === -1) return
  if (sortPhilosophers.value[idx].era === selectedEra.value) {
    sortScore.value++
    sortPhilosophers.value.splice(idx, 1)
  } else {
    selectedEra.value = ''
  }
  sortTotal.value++
  if (sortPhilosophers.value.length === 0) {
    setTimeout(newSortGame, 1500)
  }
}
</script>

<template>
  <div class="game-page container">
    <h1>哲学游戏</h1>
    <p class="sub">三道题，五分钟——和哲学家过几招</p>

    <!-- Game tabs -->
    <div class="game-tabs">
      <button :class="{ active: game === 1 }" @click="game = 1">名言猜人</button>
      <button :class="{ active: game === 2 }" @click="game = 2">时代归类</button>
    </div>

    <!-- ── Game 1: 名言猜人 ── -->
    <div v-if="game === 1" class="game-area">
      <div class="quiz-header">
        <span class="quiz-counter">得分 {{ score1 }} / {{ total1 }}</span>
        <span v-if="streak >= 3" class="streak-badge">🔥 {{ streak }} 连对</span>
      </div>

      <blockquote class="quiz-quote">"{{ currentQuote.text }}"</blockquote>
      <p class="quiz-prompt">这句话是谁说的？</p>

      <div class="quiz-options">
        <button
          v-for="(q, i) in options1"
          :key="i"
          :class="['quiz-btn', {
            correct: answered && q.author_id === currentQuote.author_id,
            wrong: answered && q.author_id === pickedId && q.author_id !== currentQuote.author_id,
          }]"
          :disabled="answered"
          @click="guess(q)"
        >
          {{ q.author }}
        </button>
      </div>
    </div>

    <!-- ── Game 2: 时代归类 ── -->
    <div v-if="game === 2" class="game-area">
      <div class="quiz-header">
        <span class="quiz-counter">得分 {{ sortScore }}</span>
      </div>

      <p class="sort-prompt">先点一个时代，再点哲学家——把他们归到正确的时代</p>

      <div class="era-selector">
        <button
          v-for="era in eras_order"
          :key="era"
          :class="['era-btn', { active: selectedEra === era }]"
          @click="selectedEra = era"
        >
          {{ eraMap.get(era)?.label || era }}
        </button>
      </div>

      <div class="sort-philosophers" v-if="sortPhilosophers.length">
        <button
          v-for="p in sortPhilosophers"
          :key="p.id"
          class="sort-card"
          :class="{ selected: !!selectedEra }"
          @click="selectedEra ? assignEra(p.id) : () => {}"
        >
          {{ p.name }}
        </button>
      </div>
      <p v-else class="done-msg">🎉 全部正确！下一轮…</p>
    </div>
  </div>
</template>

<style scoped>
.game-page { padding-top: var(--space-xl); }

.game-page h1 {
  font-family: var(--font-serif);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.sub {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-xl);
}

/* ── Tabs ── */
.game-tabs {
  display: flex;
  gap: 0;
  margin-bottom: var(--space-xl);
  border-bottom: 2px solid var(--color-border);
}
.game-tabs button {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-muted);
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all var(--duration-fast);
}
.game-tabs button.active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.game-area {
  max-width: 640px;
}

/* ── Header ── */
.quiz-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}
.quiz-counter {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
.streak-badge {
  font-size: var(--text-xs);
  padding: 2px 10px;
  background: var(--color-accent-bg);
  color: var(--color-accent);
  border-radius: var(--radius-full);
  font-weight: 500;
}

/* ── Quote ── */
.quiz-quote {
  font-family: var(--font-serif);
  font-size: var(--text-xl);
  line-height: 1.8;
  font-style: italic;
  color: var(--color-text);
  padding: var(--space-lg);
  border-left: 4px solid var(--color-accent-soft);
  background: var(--color-card-bg);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  margin-bottom: var(--space-md);
}
.quiz-prompt {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

/* ── Options ── */
.quiz-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}
.quiz-btn {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--text-base);
  text-align: left;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--duration-fast);
}
.quiz-btn:hover:not(:disabled) {
  border-color: var(--color-accent-soft);
  background: var(--color-accent-bg);
}
.quiz-btn.correct {
  border-color: #4a8c5c;
  background: rgba(74, 140, 92, 0.12);
  color: #4a8c5c;
  font-weight: 600;
}
.quiz-btn.wrong {
  border-color: #c44;
  background: rgba(204, 68, 68, 0.08);
  color: #c44;
}

/* ── Sort Game ── */
.sort-prompt {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}
.era-selector {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-bottom: var(--space-xl);
}
.era-btn {
  padding: var(--space-xs) var(--space-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-full);
  color: var(--color-text-muted);
  background: var(--color-card-bg);
  transition: all var(--duration-fast);
}
.era-btn:hover { border-color: var(--color-accent-soft); }
.era-btn.active {
  background: var(--color-accent);
  color: #fff;
  border-color: var(--color-accent);
}
.sort-philosophers {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
.sort-card {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--text-base);
  font-family: var(--font-serif);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-md);
  background: var(--color-card-bg);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--duration-fast);
}
.sort-card:hover { border-color: var(--color-accent-soft); }
.done-msg {
  text-align: center;
  font-size: var(--text-lg);
  padding: var(--space-2xl);
  color: var(--color-accent);
}
</style>
