<script setup>
import { useToolsStore } from '../stores/tools'
import ToolCard from './ToolCard.vue'

const store = useToolsStore()
</script>

<template>
  <div>
    <div v-if="store.loading" class="loading">加载中...</div>
    <div v-else-if="store.error" class="error">加载失败：{{ store.error }}</div>
    <div v-else-if="store.filteredTools.length === 0" class="empty">
      <span class="empty-icon">🔍</span>
      <p>没有找到匹配的 AI 工具</p>
      <p class="empty-hint">试试换个关键词或清除已选标签</p>
    </div>
    <div v-else class="tool-grid">
      <ToolCard v-for="tool in store.filteredTools" :key="tool.id" :tool="tool" />
    </div>
  </div>
</template>

<style scoped>
.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.loading,
.error,
.empty {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-secondary);
}

.empty-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 16px;
}

.empty p {
  font-size: 16px;
  margin-bottom: 6px;
}

.empty-hint {
  font-size: 13px;
  opacity: 0.6;
}
</style>
