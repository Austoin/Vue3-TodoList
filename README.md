
# 🗞️ 习惯追踪器 (Habit Tracker)

一个基于 Vue 3 的习惯追踪应用，采用独特的 **Newsprint（报纸）** 设计风格，帮助用户建立和维持良好的日常习惯。

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)
![Pinia](https://img.shields.io/badge/Pinia-2.x-yellow?style=flat-square)

## 📖 目录

- [项目简介](#-项目简介)
- [技术栈](#-技术栈)
- [快速开始](#-快速开始)
- [项目结构](#-项目结构)
- [目录说明](#-目录说明)
- [文件详解](#-文件详解)
- [核心功能](#-核心功能)
- [设计风格](#-设计风格)
- [API 参考](#-api-参考)

---

## 🎯 项目简介

习惯追踪器是一个帮助用户培养良好习惯的 Web 应用。用户可以：

- ✅ 创建和管理日常习惯
- 📅 按日期查看和打卡习惯
- 📊 查看详细的统计数据和趋势图表
- 🏆 解锁成就系统，获得激励
- 📈 追踪连续打卡天数

## 🛠️ 技术栈

### 核心框架

| 技术 | 版本 | 说明 |
|------|------|------|
| **Vue.js 3** | ^3.x | 渐进式 JavaScript 框架，使用 Composition API |
| **Vite** | ^5.x | 下一代前端构建工具，提供极速的开发体验 |
| **Vue Router** | ^4.x | Vue.js 官方路由管理器 |
| **Pinia** | ^2.x | Vue.js 官方状态管理库 |

### 开发工具

| 工具 | 说明 |
|------|------|
| **ESLint** | JavaScript 代码检查工具 |
| **Prettier** | 代码格式化工具 |
| **VS Code** | 推荐的代码编辑器 |

### 设计资源

| 资源 | 说明 |
|------|------|
| **Playfair Display** | 衬线字体，用于标题 |
| **Inter** | 无衬线字体，用于正文 |
| **CSS Custom Properties** | CSS 变量实现主题系统 |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

### 安装步骤

```bash
# 1. 克隆项目（如果是从仓库获取）
git clone <repository-url>
cd habit-tracker

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 在浏览器中打开
# 默认地址: http://localhost:5173
```

### 构建生产版本

```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（热重载） |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |
| `npm run lint` | 运行代码检查 |

---

## 📁 项目结构

```
habit-tracker/
├── 📄 index.html          # HTML 入口文件
├── 📄 package.json        # 项目配置和依赖
├── 📄 vite.config.js      # Vite 构建配置
├── 📄 README.md           # 项目文档（本文件）
│
├── 📂 src/                # 源代码目录
│   ├── 📄 main.js         # 应用入口文件
│   ├── 📄 App.vue         # 根组件
│   │
│   ├── 📂 components/     # 可复用组件
│   │   ├── 📄 NavBar.vue           # 底部导航栏
│   │   ├── 📄 HabitCard.vue        # 习惯卡片
│   │   ├── 📄 ProgressRing.vue     # 进度环
│   │   ├── 📄 DatePicker.vue       # 日期选择器
│   │   ├── 📄 AddHabitModal.vue    # 添加习惯弹窗
│   │   ├── 📄 EditHabitModal.vue   # 编辑习惯弹窗
│   │   ├── 📄 HabitCalendar.vue    # 习惯日历
│   │   ├── 📄 StatsCard.vue        # 统计卡片
│   │   ├── 📄 HeatmapCalendar.vue  # 热力图日历
│   │   ├── 📄 TrendChart.vue       # 趋势图表
│   │   └── 📄 HabitRanking.vue     # 习惯排名
│   │
│   ├── 📂 views/          # 页面视图
│   │   ├── 📄 TodayView.vue        # 今日习惯页
│   │   ├── 📄 StatsView.vue        # 统计页面
│   │   ├── 📄 AchievementsView.vue # 成就页面
│   │   └── 📄 HabitDetailView.vue  # 习惯详情页
│   │
│   ├── 📂 stores/         # Pinia 状态管理
│   │   ├── 📄 habits.js            # 习惯数据 Store
│   │   └── 📄 achievements.js      # 成就数据 Store
│   │
│   ├── 📂 router/         # 路由配置
│   │   └── 📄 index.js             # 路由定义
│   │
│   └── 📂 styles/         # 全局样式
│       └── 📄 main.css             # 主样式文件
│
└── 📂 .vscode/            # VS Code 配置
    └── 📄 settings.json            # 编辑器设置
```

---

## 📂 目录说明

### `/src` - 源代码目录

这是项目的核心目录，包含所有的源代码文件。

### `/src/components` - 组件目录

存放可复用的 Vue 组件。这些组件是构建页面的"积木块"，可以在多个地方重复使用。

**组件设计原则：**
- 单一职责：每个组件只做一件事
- 可复用性：组件应该能在不同场景下使用
- Props 驱动：通过 props 接收数据，通过 events 向外通信

### `/src/views` - 视图目录

存放页面级别的组件。每个视图对应一个路由，是用户看到的完整页面。

**视图与组件的区别：**
- 视图是页面，组件是页面的一部分
- 视图通常与路由绑定
- 视图负责组合多个组件

### `/src/stores` - 状态管理目录

使用 Pinia 进行状态管理。Store 是应用的"数据中心"，管理全局共享的数据。

**为什么需要状态管理？**
- 多个组件需要共享数据
- 数据需要持久化（保存到 localStorage）
- 复杂的数据操作逻辑需要集中管理

### `/src/router` - 路由目录

定义应用的页面导航规则。路由决定了 URL 和页面的对应关系。

### `/src/styles` - 样式目录

存放全局 CSS 样式文件，包括设计系统的变量定义。

---

## 📄 文件详解

### 根目录文件

#### `index.html`
```html
<!-- HTML 入口文件 -->
<!-- Vite 会自动注入 JavaScript 和 CSS -->
```
- **作用**：应用的 HTML 模板
- **重要元素**：`<div id="app">` 是 Vue 应用的挂载点

#### `package.json`
```json
{
  "name": "habit-tracker",
  "scripts": {
    "dev": "vite",           // 开发命令
    "build": "vite build",   // 构建命令
    "preview": "vite preview" // 预览命令
  },
  "dependencies": {
    "vue": "^3.x",           // Vue 框架
    "vue-router": "^4.x",    // 路由
    "pinia": "^2.x"          // 状态管理
  }
}
```
- **作用**：定义项目信息、脚本命令和依赖包

#### `vite.config.js`
```javascript
// Vite 构建工具的配置文件
export default defineConfig({
  plugins: [vue()],  // 使用 Vue 插件
  // 可以配置代理、别名等
})
```
- **作用**：配置构建工具的行为

---

### 源代码文件

#### `src/main.js` - 应用入口

```javascript
import { createApp } from 'vue'      // 导入 Vue
import { createPinia } from 'pinia'  // 导入 Pinia
import App from './App.vue'          // 导入根组件
import router from './router'        // 导入路由

const app = createApp(App)  // 创建 Vue 应用实例
app.use(createPinia())      // 安装 Pinia 插件
app.use(router)             // 安装路由插件
app.mount('#app')           // 挂载到 DOM
```

**执行流程：**
1. 创建 Vue 应用实例
2. 安装必要的插件（Pinia、Router）
3. 将应用挂载到 HTML 中的 `#app` 元素

---

#### `src/App.vue` - 根组件

```vue
<template>
  <!-- 顶部装饰线 -->
  <div class="top-border"></div>
  
  <!-- 主内容区域 -->
  <main class="main-content">
    <router-view />  <!-- 路由出口，显示当前页面 -->
  </main>
  
  <!-- 底部导航栏 -->
  <NavBar />
</template>
```

**组件结构：**
- `<router-view>` - 动态显示当前路由对应的页面
- `<NavBar>` - 固定在底部的导航栏

---

### 组件文件详解

#### `src/components/NavBar.vue` - 导航栏

```vue
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()  // 获取当前路由信息
</script>

<template>
  <nav class="navbar">
    <router-link to="/">今日</router-link>
    <router-link to="/stats">统计</router-link>
    <router-link to="/achievements">成就</router-link>
  </nav>
</template>
```

**功能说明：**
- 提供页面间的导航
- 高亮显示当前所在页面
- 使用 `<router-link>` 实现无刷新跳转

---

#### `src/components/HabitCard.vue` - 习惯卡片

```vue
<script setup>
// Props: 从父组件接收数据
const props = defineProps({
  habit: Object,        // 习惯数据对象
  selectedDate: String  // 当前选中的日期
})

// 计算属性：判断习惯是否已完成
const isCompleted = computed(() => {
  return habitsStore.isHabitCompletedOnDate(props.habit.id, props.selectedDate)
})

// 方法：切换完成状态
const toggleComplete = () => {
  habitsStore.toggleHabitCompletion(props.habit.id, props.selectedDate)
}
</script>
```

**Props 说明：**
| Prop | 类型 | 说明 |
|------|------|------|
| `habit` | Object | 习惯数据，包含 id、name、icon 等 |
| `selectedDate` | String | 当前选中的日期，格式 YYYY-MM-DD |

**功能说明：**
- 显示习惯的基本信息（图标、名称、分类）
- 显示本周的完成进度
- 点击复选框可以打卡/取消打卡
- 点击卡片可以进入详情页

---

#### `src/components/DatePicker.vue` - 日期选择器

```vue
<script setup>
// 双向绑定：v-model 的实现
const model = defineModel()  // Vue 3.4+ 的新语法

// 生成一周的日期数组
const weekDays = computed(() => {
  // 返回包含日期信息的数组
  // 每个元素包含：date, day, dayName, isToday
})
</script>
```

**功能说明：**
- 显示一周的日期
- 支持左右切换周
- 高亮显示今天和选中的日期
- 使用 `v-model` 实现双向数据绑定

---

#### `src/components/AddHabitModal.vue` - 添加习惯弹窗

```vue
<script setup>
// 表单数据
const formData = ref({
  name: '',           // 习惯名称
  icon: '🎯',         // 图标
  category: 'other',  // 分类
  frequency: 'daily', // 频率
  description: ''     // 描述
})

// 提交表单
const handleSubmit = () => {
  habitsStore.addHabit(formData.value)
  emit('close')  // 关闭弹窗
}
</script>
```

**表单字段：**
| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | String | 习惯名称（必填） |
| `icon` | String | Emoji 图标 |
| `category` | String | 分类（健康、学习等） |
| `frequency` | String | 频率（每日/每周） |
| `description` | String | 详细描述 |

---

#### `src/components/HeatmapCalendar.vue` - 热力图日历

```vue
<script setup>
// 生成热力图数据
const heatmapData = computed(() => {
  // 遍历过去 N 天
  // 计算每天的完成率
  // 返回带有 level (0-4) 的数据数组
})

// 根据完成率计算等级
const getLevel = (rate) => {
  if (rate === 0) return 0
  if (rate < 25) return 1
  if (rate < 50) return 2
  if (rate < 75) return 3
  return 4
}
</script>
```

**等级说明：**
| 等级 | 完成率 | 颜色 |
|------|--------|------|
| 0 | 0% | 白色 |
| 1 | 1-24% | 浅灰 |
| 2 | 25-49% | 灰色 |
| 3 | 50-74% | 深灰 |
| 4 | 75-100% | 黑色 |

---

### 视图文件详解

#### `src/views/TodayView.vue` - 今日习惯页

```vue
<template>
  <!-- 报纸风格头部 -->
  <header class="page-header">
    <h1>习惯追踪</h1>
    <p>Habit Tracker Daily</p>
  </header>

  <!-- 日期选择器 -->
  <DatePicker v-model="selectedDate" />

  <!-- 今日概览 -->
  <section class="overview-section">
    <div class="stat-main">
      {{ completedCount }}/{{ totalCount }}
    </div>
  </section>

  <!-- 习惯列表 -->
  <section class="habits-section">
    <HabitCard 
      v-for="habit in habits" 
      :key="habit.id"
      :habit="habit"
      :selectedDate="selectedDate"
    />
  </section>
</template>
```

**页面结构：**
1. **头部**：显示标题和日期
2. **日期选择器**：选择要查看的日期
3. **今日概览**：显示完成进度
4. **习惯列表**：显示所有习惯卡片

---

#### `src/views/StatsView.vue` - 统计页面

```vue
<script setup>
// 时间范围选项
const timeRange = ref('week')  // week | month | year

// 获取统计数据
const stats = computed(() => {
  return habitsStore.getStatsData(getDays(timeRange.value))
})
</script>
```

**统计指标：**
| 指标 | 说明 |
|------|------|
| 完成率 | 总体完成百分比 |
| 当前连续 | 当前连续打卡天数 |
| 最佳记录 | 历史最长连续天数 |
| 总打卡 | 累计打卡次数 |

---

#### `src/views/AchievementsView.vue` - 成就页面

```vue
<script setup>
// 成就分类
const categories = [
  { id: 'all', name: '全部' },
  { id: 'streak', name: '连续打卡' },
  { id: 'perfect', name: '完美记录' },
  // ...
]

// 筛选成就
const filteredAchievements = computed(() => {
  return achievementsStore.getAchievementsByCategory(selectedCategory.value)
})
</script>
```

**成就类型：**
| 类型 | 说明 | 示例 |
|------|------|------|
| streak | 连续打卡 | 连续7天、30天、100天 |
| perfect | 完美记录 | 一周全勤、一月全勤 |
| habit_count | 习惯数量 | 创建5个、10个习惯 |
| total_completions | 累计打卡 | 打卡100次、500次 |

---

### Store 文件详解

#### `src/stores/habits.js` - 习惯数据管理

```javascript
export const useHabitsStore = defineStore('habits', () => {
  // ========== 状态 (State) ==========
  const habits = ref([])           // 习惯列表
  const selectedDate = ref('')     // 选中的日期

  // ========== 计算属性 (Getters) ==========
  const activeHabits = computed(() => {
    return habits.value.filter(h => !h.archived)
  })

  // ========== 方法 (Actions) ==========
  const addHabit = (habitData) => {
    // 添加新习惯
  }

  const toggleHabitCompletion = (habitId, date) => {
    // 切换打卡状态
  }

  // 返回需要暴露的内容
  return {
    habits,
    selectedDate,
    activeHabits,
    addHabit,
    toggleHabitCompletion,
    // ...
  }
})
```

**核心方法说明：**

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| `addHabit` | habitData: Object | newHabit: Object | 添加新习惯 |
| `updateHabit` | id: String, updates: Object | void | 更新习惯信息 |
| `deleteHabit` | id: String | void | 删除习惯 |
| `toggleHabitCompletion` | habitId: String, date: String | void | 切换打卡状态 |
| `getHabitById` | id: String | habit: Object | 根据 ID 获取习惯 |
| `getStreakDays` | habitId: String | days: Number | 获取连续打卡天数 |
| `getLongestStreak` | habitId: String | days: Number | 获取最长连续天数 |
| `getCompletionRate` | habitId: String, days: Number | rate: Number | 获取完成率 |
| `isHabitCompletedOnDate` | habitId: String, date: String | boolean | 检查指定日期是否完成 |
| `getWeekProgress` | habitId: String | Array | 获取本周进度 |
| `getStatsData` | days: Number | Object | 获取统计数据 |

**习惯数据结构：**

```javascript
{
  id: 'abc123',              // 唯一标识符
  name: '早起',              // 习惯名称
  icon: '☀️',               // Emoji 图标
  description: '每天6点起床', // 描述
  category: 'health',        // 分类
  frequency: 'daily',        // 频率
  repeat: 'daily',           // 重复规则
  customDays: [],            // 自定义重复日
  reminderTime: '06:00',     // 提醒时间
  createdAt: '2025-12-27',   // 创建日期
  archived: false,           // 是否归档
  records: {                 // 打卡记录
    '2025-12-27': { completed: true, note: '第一天！' },
    '2025-12-28': { completed: true, note: '' },
    // ...
  }
}
```

---

#### `src/stores/achievements.js` - 成就数据管理

```javascript
export const useAchievementsStore = defineStore('achievements', () => {
  // 成就定义
  const achievements = ref([
    {
      id: 'streak_7',
      name: '初露锋芒',
      description: '任意习惯连续打卡7天',
      icon: '🔥',
      type: 'streak',
      requirement: 7,
      unlocked: false,
      unlockedAt: null
    },
    // ...更多成就
  ])

  // 检查并解锁成就
  const checkAndUnlockAchievements = () => {
    // 遍历所有成就
    // 检查是否满足解锁条件
    // 更新解锁状态
  }
})
```

---

### 路由文件详解

#### `src/router/index.js` - 路由配置

```javascript
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',                    // URL 路径
    name: 'today',                // 路由名称
    component: TodayView          // 对应的组件
  },
  {
    path: '/stats',
    name: 'stats',
    component: StatsView
  },
  {
    path: '/achievements',
    name: 'achievements',
    component: AchievementsView
  },
  {
    path: '/habit/:id',           // 动态路由，:id 是参数
    name: 'habit-detail',
    component: HabitDetailView
  }
]

const router = createRouter({
  history: createWebHistory(),    // 使用 HTML5 History 模式
  routes
})

export default router
```

**路由说明：**
| 路径 | 名称 | 说明 |
|------|------|------|
| `/` | today | 今日习惯页（首页） |
| `/stats` | stats | 统计页面 |
| `/achievements` | achievements | 成就页面 |
| `/habit/:id` | habit-detail | 习惯详情页（动态路由） |

---

### 样式文件详解

#### `src/styles/main.css` - 全局样式

```css
/* ========== CSS 变量定义 ========== */
:root {
  /* 颜色系统 */
  --bg-primary: #faf9f6;      /* 主背景色（奶油色） */
  --bg-secondary: #f5f4f1;    /* 次要背景色 */
  --bg-card: #ffffff;         /* 卡片背景色 */
  
  --primary-color: #1a1a1a;   /* 主色调（黑色） */
  --accent-color: #c41e3a;    /* 强调色（红色） */
  
  --text-primary: #1a1a1a;    /* 主要文字 */
  --text-secondary: #4a4a4a;  /* 次要文字 */
  --text-tertiary: #6b6b6b;   /* 第三级文字 */
  
  --border-color: #e5e5e5;    /* 边框颜色 */
  --border-dark: #1a1a1a;     /* 深色边框 */
  
  /* 字体系统 */
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-sans: 'Inter', -apple-system, sans-serif;
  
  /* 过渡动画 */
  --transition-fast: 0.15s ease;
  --transition-normal: 0.3s ease;
}

/* ========== 全局重置 ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ========== 通用组件样式 ========== */
.btn {
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  border: 2px solid var(--border-dark);
  transition: all var(--transition-fast);
}

.btn-primary {
  background: var(--primary-color);
  color: var(--text-inverse);
}
```

**CSS 变量的好处：**
1. 统一管理颜色和尺寸
2. 方便主题切换
3. 提高代码可维护性

---

## ✨ 核心功能

### 1. 习惯管理

```javascript
// 创建习惯
habitsStore.addHabit({
  name: '阅读',
  icon: '📚',
  category: 'learning',
  frequency: 'daily'
})

// 打卡
habitsStore.toggleHabitCompletion(habitId, '2025-12-28')

// 删除习惯
habitsStore.deleteHabit(habitId)
```

### 2. 数据统计

```javascript
// 获取统计数据
const stats = habitsStore.getStatsData(30)  // 最近30天

// stats 包含：
// - totalHabits: 习惯总数
// - overallCompletionRate: 总体完成率
// - bestHabit: 表现最好的习惯
// - dailyData: 每日数据数组
// - habitRanking: 习惯排名
```

### 3. 成就系统

```javascript
// 检查成就
achievementsStore.checkAndUnlockAchievements()

// 获取已解锁成就
const unlocked = achievementsStore.unlockedAchievements

// 获取成就进度
const progress = achievement.progress  // { current: 5, required: 7, percentage: 71 }
```

---

## 🎨 设计风格

本项目采用 **Newsprint（报纸）** 设计风格，灵感来源于传统印刷媒体。

### 设计特点

| 特点 | 说明 |
|------|------|
| **颜色** | 黑白为主，红色点缀 |
| **字体** | 衬线字体标题 + 无衬线正文 |
| **布局** | 清晰的网格系统 |
| **装饰** | 分隔线、方块标记 |
| **阴影** | 极少使用，以边框为主 |

### 颜色方案

```
主背景: #faf9f6 (奶油色/纸张色)
主色调: #1a1a1a (黑色)
强调色: #c41e3a (红色)
成功色: #2d5016 (深绿色)
```

### 字体层级

```
大标题: Playfair Display, 2.5-3rem, 900 weight
小标题: Playfair Display, 1.25-1.5rem, 700 weight
正文:   Inter, 0.875-1rem, 400 weight
标签:   Inter, 0.75rem, 600 weight, 大写字母
```

---

## 📚 API 参考

### Habits Store API

#### 状态 (State)

| 名称 | 类型 | 说明 |
|------|------|------|
| `habits` | `Ref<Array>` | 所有习惯的数组 |
| `selectedDate` | `Ref<String>` | 当前选中的日期 |

#### 计算属性 (Getters)

| 名称 | 返回类型 | 说明 |
|------|----------|------|
| `activeHabits` | `Array` | 未归档的习惯列表 |
| `archivedHabits` | `Array` | 已归档的习惯列表 |
| `todayHabits` | `Array` | 今日需要完成的习惯 |
| `todayCompletedCount` | `Number` | 今日已完成数量 |
| `todayCompletionRate` | `Number` | 今日完成率 (0-100) |

#### 方法 (Actions)

```javascript
// 添加习惯
addHabit(habitData: Object): Object

// 更新习惯
updateHabit(id: String, updates: Object): void

// 删除习惯
deleteHabit(id: String): void

// 归档习惯
archiveHabit(id: String): void

// 恢复习惯
restoreHabit(id: String): void

// 切换打卡状态
toggleHabitCompletion(habitId: String, date?: String): void

// 更新打卡笔记
updateHabitNote(habitId: String, date: String, note: String): void

// 根据 ID 获取习惯
getHabitById(id: String): Object | undefined

// 获取连续打卡天数
getStreakDays(habitId: String): Number

// 获取最长连续天数
getLongestStreak(habitId: String): Number

// 获取总完成次数
getTotalCompletions(habitId: String): Number

// 获取完成率
getCompletionRate(habitId: String, days?: Number): Number

// 获取日历数据
getCalendarData(habitId: String, year: Number, month: Number): Array

// 设置选中日期
setSelectedDate(date: Date | String): void

// 获取统计数据
getStatsData(days?: Number): Object

// 检查指定日期是否完成
isHabitCompletedOnDate(habitId: String, date: String): Boolean

// 获取习惯连续天数（别名）
getHabitStreak(habitId: String): Number

// 获取最佳连续天数（别名）
getBestStreak(habitId: String): Number

// 获取本周进度
getWeekProgress(habitId: String): Array
```

### Achievements Store API

#### 状态 (State)

| 名称 | 类型 | 说明 |
|------|------|------|
| `achievements` | `Ref<Array>` | 所有成就的数组 |

#### 计算属性 (Getters)

| 名称 | 返回类型 | 说明 |
|------|----------|------|
| `unlockedAchievements` | `Array` | 已解锁的成就 |
| `lockedAchievements` | `Array` | 未解锁的成就 |
| `stats` | `Object` | 统计信息 { unlocked, total, percentage } |

#### 方法 (Actions)

```javascript
// 检查并解锁成就
checkAndUnlockAchievements(): void

// 按分类获取成就
getAchievementsByCategory(category: String): Array
```

---

## 🔧 开发指南

### 添加新组件

1. 在 `src/components/` 目录下创建 `.vue` 文件
2. 使用 `<script setup>` 语法
3. 遵循现有的命名规范（PascalCase）

```vue
<script setup>
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  // ...
})

// Emits
const emit = defineEmits(['close', 'submit'])

// 响应式数据
const data = ref('')

// 计算属性
const computedData = computed(() => {
  // ...
})

// 方法
const handleClick = () => {
  // ...
}
</script>

<template>
  <!-- 模板内容 -->
</template>

<style scoped>
/* 组件样式 */
</style>
```

### 添加新页面

1. 在 `src/views/` 目录下创建视图组件
2. 在 `src/router/index.js` 中添加路由配置
3. 如需要，在 `NavBar.vue` 中添加导航链接

### 添加新的 Store

1. 在 `src/stores/` 目录下创建新文件
2. 使用 Pinia 的 Composition API 风格
3. 在需要的组件中导入使用

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNewStore = defineStore('storeName', () => {
  // 状态
  const state = ref([])

  // 计算属性
  const getter = computed(() => state.value.length)

  // 方法
  const action = () => {
    // ...
  }

  return {
    state,
    getter,
    action
  }
})
```

---

## 📝 代码规范

### 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `HabitCard.vue` |
| 组件名称 | PascalCase | `HabitCard` |
| Props | camelCase | `selectedDate` |
| 事件 | kebab-case | `@habit-updated` |
| CSS 类名 | kebab-case | `.habit-card` |
| Store | camelCase | `useHabitsStore` |
| 常量 | UPPER_SNAKE_CASE | `MAX_HABITS` |

### Vue 组件结构

```vue
<script setup>
// 1. 导入
import { ref, computed } from 'vue'

// 2. Props 和 Emits
const props = defineProps({})
const emit = defineEmits([])

// 3. Store
const store = useStore()

// 4. 响应式数据
const data = ref()

// 5. 计算属性
const computed = computed(() => {})

// 6. 方法
const method = () => {}

// 7. 生命周期
onMounted(() => {})
</script>

<template>
  <!-- 模板 -->
</template>

<style scoped>
/* 样式 */
</style>
```

---

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

## 🙏 致谢

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [Pinia](https://pinia.vuejs.org/) - Vue 状态管理
- [Design Prompts](https://www.designprompts.dev/) - 设计灵感来源
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) - 标题字体
- [Inter](https://fonts.google.com/specimen/Inter) - 正文字体

---

<p align="center">
  Made with ❤️ using Vue 3 + Vite
</p>