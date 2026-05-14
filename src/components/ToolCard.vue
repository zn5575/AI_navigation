<script setup>
import { useToolsStore } from '../stores/tools'

const props = defineProps({
  tool: { type: Object, required: true }
})

const store = useToolsStore()

function getIcon(tool) {
  return tool.icon || '🔧'
}

function openLink(url) {
  window.open(url, '_blank', 'noopener')
}
</script>

<template>
  <article class="tool-card" :class="{ pinned: store.isFavorite(tool.id) }" @click="openLink(tool.url)">
    <div class="card-top">
      <span class="tool-icon">{{ getIcon(tool) }}</span>
      <button
        class="fav-btn"
        :class="{ favorited: store.isFavorite(tool.id) }"
        @click.stop="store.toggleFavorite(tool.id)"
        :title="store.isFavorite(tool.id) ? '取消收藏' : '收藏'"
      >
        {{ store.isFavorite(tool.id) ? '⭐' : '☆' }}
      </button>
    </div>
    <div class="card-body">
      <h3 class="tool-name">{{ tool.name }}</h3>
      <p class="tool-desc">{{ tool.desc }}</p>
    </div>
    <div class="card-tags" v-if="tool.tags?.length">
      <span v-for="tag in tool.tags.slice(0, 3)" :key="tag" class="tag">{{ tag }}</span>
    </div>
  </article>
</template>

<style scoped>
.tool-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 20px;
  cursor: pointer;
  transition: all 0.25s;
  display: flex;
  flex-direction: column;
  position: relative;
}

.tool-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: var(--accent);
}

.tool-card.pinned {
  border-color: var(--star-color);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.tool-icon {
  font-size: 32px;
  line-height: 1;
}

.fav-btn {
  font-size: 18px;
  padding: 4px;
  border-radius: 6px;
  transition: transform 0.2s;
  line-height: 1;
}

.fav-btn:hover {
  transform: scale(1.2);
}

.fav-btn.favorited {
  font-size: 18px;
}

.card-body {
  flex: 1;
}

.tool-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 6px;
  color: var(--text-primary);
}

.tool-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 12px;
}

.tag {
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--tag-bg);
  color: var(--tag-text);
  font-size: 11px;
  font-weight: 500;
}
</style>
