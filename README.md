# 🤖 AI 导航

一个轻量级的 AI 工具导航网站，支持搜索、分类筛选、主题切换和收藏功能。

## 功能

- **🔍 搜索过滤** — 按名称和描述实时搜索
- **🏷️ 分类标签** — 多选标签筛选，内置90+ 常用 AI 工具
- **🌙 暗色/亮色主题** — 一键切换，偏好自动保存
- **⭐ 收藏置顶** — 收藏常用工具，收藏项自动排最前，localStorage 持久化
- **📡 远程数据** — 启动时自动拉取最新 AI 工具列表，离线时降级到本地数据

## 技术栈

| 技术 | 用途 |
|---|---|
| Vue 3 | Composition API + `<script setup>` |
| Vite | 构建工具 |
| Pinia | 状态管理 |
| @vueuse/core | 主题切换 (useDark) |
| CSS Grid | 响应式布局，暗色/亮色 CSS 变量 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── main.js                 # 入口：挂载 Vue + Pinia
├── App.vue                 # 根组件
├── style.css               # 主题 CSS 变量，全局样式
├── data/fallback.json      # 预置 AI 工具数据（离线降级）
├── stores/tools.js         # Pinia store：远程拉取 + 过滤 + 收藏
├── composables/useTheme.js # 暗色/亮色主题切换
└── components/
    ├── AppHeader.vue       # 顶栏
    ├── SearchBar.vue       # 搜索框
    ├── TagFilter.vue       # 分类标签
    ├── ToolCard.vue        # 工具卡片
    └── ToolGrid.vue        # 响应式网格
```

## 数据来源

默认从 [lakey009/AI-Tools-List](https://github.com/lakey009/AI-Tools-List) 拉取远程数据，如果网络不可达则自动降级到本地预置的 90+ 常用 AI 工具。

## License

MIT
