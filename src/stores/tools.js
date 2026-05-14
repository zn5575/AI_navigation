import { defineStore } from 'pinia'
import { ref, computed, shallowRef } from 'vue'
import { useStorage } from '@vueuse/core'
import fallbackData from '../data/fallback.json'

const REMOTE_URL = 'https://raw.githubusercontent.com/lakey009/AI-Tools-List/main/data.json'

export const useToolsStore = defineStore('tools', () => {
  const allTools = shallowRef([])
  const loading = ref(false)
  const error = ref('')
  const searchKeyword = ref('')
  const selectedTags = ref([])
  const favorites = useStorage('ai-nav-favorites', [])

  const allTags = computed(() => {
    const tagSet = new Set()
    allTools.value.forEach(t => t.tags?.forEach(tag => tagSet.add(tag)))
    return [...tagSet].sort()
  })

  const filteredTools = computed(() => {
    let list = allTools.value.slice()

    if (searchKeyword.value) {
      const kw = searchKeyword.value.toLowerCase()
      list = list.filter(t =>
        t.name.toLowerCase().includes(kw) ||
        (t.desc || t.description || '').toLowerCase().includes(kw)
      )
    }

    if (selectedTags.value.length > 0) {
      list = list.filter(t =>
        t.tags && selectedTags.value.some(tag => t.tags.includes(tag))
      )
    }

    const favIds = new Set(favorites.value)
    return [...list].sort((a, b) => {
      const aFav = favIds.has(a.id) ? 1 : 0
      const bFav = favIds.has(b.id) ? 1 : 0
      return bFav - aFav
    })
  })

  function toggleFavorite(id) {
    const idx = favorites.value.indexOf(id)
    if (idx >= 0) {
      favorites.value.splice(idx, 1)
    } else {
      favorites.value.push(id)
    }
  }

  function isFavorite(id) {
    return favorites.value.includes(id)
  }

  function toggleTag(tag) {
    const idx = selectedTags.value.indexOf(tag)
    if (idx >= 0) {
      selectedTags.value.splice(idx, 1)
    } else {
      selectedTags.value.push(tag)
    }
  }

  function normalizeTool(item) {
    return {
      id: item.id || item.handle || crypto.randomUUID(),
      name: item.name || item.title || 'Unknown',
      desc: item.desc || item.description || item.summary || '',
      url: item.url || item.website || item.href || '#',
      tags: Array.isArray(item.tags) ? item.tags : (item.category ? [item.category] : []),
      icon: item.icon || item.logo || item.image || '',
    }
  }

  async function fetchTools() {
    loading.value = true
    error.value = ''
    try {
      const res = await fetch(REMOTE_URL, { signal: AbortSignal.timeout(8000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const list = Array.isArray(data) ? data : (data.data || data.tools || data.items || [])
      allTools.value = list.slice(0, 300).map(normalizeTool)
    } catch (e) {
      console.warn('远程数据加载失败，使用本地数据:', e.message)
      allTools.value = fallbackData
    } finally {
      loading.value = false
    }
  }

  return {
    allTools,
    loading,
    error,
    searchKeyword,
    selectedTags,
    favorites,
    allTags,
    filteredTools,
    toggleFavorite,
    isFavorite,
    toggleTag,
    fetchTools,
  }
})
