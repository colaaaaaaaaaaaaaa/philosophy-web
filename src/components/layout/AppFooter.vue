<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-line"></div>
      <p>不尽言 · 思想常青</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: var(--space-2xl) var(--space-lg);
  text-align: center;
}

.footer-inner {
  max-width: var(--max-width-content);
  margin: 0 auto;
}

.footer-line {
  width: 24px;
  height: 2px;
  background: var(--color-accent-soft);
  margin: 0 auto var(--space-md);
  border-radius: 1px;
}

.footer p {
  font-size: var(--text-xs);
  color: var(--color-text-faint);
  letter-spacing: 0.05em;
}
</style>
