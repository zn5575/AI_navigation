<script setup>
import { onMounted } from 'vue'
import { useToolsStore } from './stores/tools'
import AppHeader from './components/AppHeader.vue'
import SearchBar from './components/SearchBar.vue'
import TagFilter from './components/TagFilter.vue'
import ToolGrid from './components/ToolGrid.vue'

const store = useToolsStore()

onMounted(() => {
  store.fetchTools()
})
</script>

<template>
  <AppHeader />
  <div class="toolbar">
    <SearchBar />
  </div>
  <TagFilter />
  <ToolGrid />
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
</style>
