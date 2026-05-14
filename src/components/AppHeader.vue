<script setup>
import { useTheme } from '../composables/useTheme'

const { isDark, toggleDark } = useTheme()
</script>

<template>
  <header class="app-header">
    <div class="logo">
      <span class="logo-icon">🤖</span>
      <h1>AI 导航</h1>
    </div>
    <div class="header-right">
      <button class="theme-btn" @click="toggleDark()" :title="isDark ? '切换亮色模式' : '切换暗色模式'">
        <span v-if="isDark">☀️</span>
        <span v-else>🌙</span>
      </button>
      <a href="https://github.com" target="_blank" class="github-link" title="GitHub">⭐</a>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 28px;
}

.logo h1 {
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent), #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  background: var(--bg-secondary);
  transition: background 0.2s;
}

.theme-btn:hover {
  background: var(--border-color);
}

.github-link {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  background: var(--bg-secondary);
  transition: background 0.2s;
}

.github-link:hover {
  background: var(--border-color);
}
</style>
