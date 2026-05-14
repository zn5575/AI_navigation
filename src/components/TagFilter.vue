<script setup>
import { useToolsStore } from '../stores/tools'
import { computed } from 'vue'

const store = useToolsStore()

const tagCounts = computed(() => {
  const counts = {}
  store.allTools.forEach(t => {
    t.tags?.forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1
    })
  })
  return counts
})
</script>

<template>
  <div class="tag-filter" v-if="store.allTags.length > 0">
    <button
      v-for="tag in store.allTags"
      :key="tag"
      class="tag-chip"
      :class="{ active: store.selectedTags.includes(tag) }"
      @click="store.toggleTag(tag)"
    >
      {{ tag }}
      <span class="tag-count">{{ tagCounts[tag] || 0 }}</span>
    </button>
  </div>
</template>

<style scoped>
.tag-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  background: var(--tag-bg);
  color: var(--tag-text);
  transition: all 0.2s;
  font-weight: 500;
}

.tag-chip:hover {
  opacity: 0.8;
}

.tag-chip.active {
  background: var(--accent);
  color: #fff;
}

.tag-count {
  font-size: 11px;
  opacity: 0.7;
}
</style>
