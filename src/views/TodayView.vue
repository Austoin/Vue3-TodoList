<script setup>
import { ref, computed } from 'vue'
import { useHabitsStore } from '../stores/habits'
import HabitCard from '../components/HabitCard.vue'
import AddHabitModal from '../components/AddHabitModal.vue'
import DatePicker from '../components/DatePicker.vue'

const habitsStore = useHabitsStore()
const showAddModal = ref(false)
const selectedDate = ref(new Date().toISOString().split('T')[0])

const habits = computed(() => habitsStore.habits)
const completedCount = computed(() => {
  return habits.value.filter(h => 
    habitsStore.isHabitCompletedOnDate(h.id, selectedDate.value)
  ).length
})
const totalCount = computed(() => habits.value.length)
const progressPercentage = computed(() => {
  if (totalCount.value === 0) return 0
  return Math.round((completedCount.value / totalCount.value) * 100)
})

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  
  if (dateStr === today.toISOString().split('T')[0]) {
    return '今日'
  } else if (dateStr === yesterday.toISOString().split('T')[0]) {
    return '昨日'
  }
  
  return date.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}

const getCurrentTime = () => {
  const now = new Date()
  return now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}
</script>

<template>
  <div class="today-view">
    <!-- 报纸风格头部 -->
    <header class="page-header">
      <div class="header-top">
        <span class="edition-label">每日版</span>
        <span class="date-label">{{ getCurrentTime() }}</span>
      </div>
      <div class="header-divider"></div>
      <h1 class="page-title">习惯追踪</h1>
      <p class="page-subtitle">Habit Tracker Daily</p>
      <div class="header-divider thick"></div>
    </header>

    <!-- 日期选择器 -->
    <section class="date-section">
      <DatePicker v-model="selectedDate" />
    </section>

    <!-- 今日概览 - 报纸风格 -->
    <section class="overview-section">
      <div class="section-header">
        <span class="section-label">■ 今日概览</span>
      </div>
      <div class="overview-content">
        <div class="overview-stats">
          <div class="stat-main">
            <span class="stat-number">{{ completedCount }}</span>
            <span class="stat-separator">/</span>
            <span class="stat-total">{{ totalCount }}</span>
          </div>
          <p class="stat-label">已完成习惯</p>
        </div>
        <div class="overview-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: `${progressPercentage}%` }"></div>
          </div>
          <span class="progress-text">{{ progressPercentage }}% 完成率</span>
        </div>
      </div>
    </section>

    <!-- 习惯列表 -->
    <section class="habits-section">
      <div class="section-header">
        <span class="section-label">■ {{ formatDate(selectedDate) }}习惯</span>
        <button class="add-btn" @click="showAddModal = true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="8" y1="3" x2="8" y2="13"/>
            <line x1="3" y1="8" x2="13" y2="8"/>
          </svg>
          新增
        </button>
      </div>

      <div v-if="habits.length > 0" class="habits-list">
        <HabitCard
          v-for="habit in habits"
          :key="habit.id"
          :habit="habit"
          :selectedDate="selectedDate"
        />
      </div>

      <!-- 空状态 -->
      <div v-else class="empty-state">
        <div class="empty-icon">📰</div>
        <h3 class="empty-title">暂无习惯</h3>
        <p class="empty-desc">点击上方"新增"按钮添加你的第一个习惯</p>
        <button class="btn btn-primary" @click="showAddModal = true">
          添加习惯
        </button>
      </div>
    </section>

    <!-- 添加习惯弹窗 -->
    <AddHabitModal 
      v-if="showAddModal" 
      @close="showAddModal = false"
    />
  </div>
</template>

<style scoped>
.today-view {
  max-width: 800px;
  margin: 0 auto;
}

/* 报纸风格头部 */
.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.edition-label {
  font-weight: 600;
}

.header-divider {
  height: 1px;
  background: var(--border-color);
  margin: 0.5rem 0;
}

.header-divider.thick {
  height: 3px;
  background: var(--primary-color);
}

.page-title {
  font-family: var(--font-serif);
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin: 1rem 0 0.25rem;
  color: var(--text-primary);
}

.page-subtitle {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-style: italic;
  color: var(--text-tertiary);
  margin-bottom: 0.5rem;
}

/* 日期选择区域 */
.date-section {
  margin-bottom: 1.5rem;
}

/* 概览区域 */
.overview-section {
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-label {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-primary);
}

.overview-content {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.overview-stats {
  text-align: center;
}

.stat-main {
  font-family: var(--font-serif);
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
  color: var(--text-primary);
}

.stat-number {
  color: var(--accent-color);
}

.stat-separator {
  color: var(--text-muted);
  margin: 0 0.25rem;
}

.stat-total {
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 0.5rem;
}

.overview-progress {
  flex: 1;
}

.progress-bar {
  height: 8px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--primary-color);
  transition: width 0.3s ease;
}

.progress-text {
  display: block;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-top: 0.5rem;
  text-align: right;
}

/* 习惯列表区域 */
.habits-section {
  margin-bottom: 2rem;
}

.add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--border-dark);
  transition: all var(--transition-fast);
}

.add-btn:hover {
  background: var(--primary-color);
  color: var(--text-inverse);
}

.habits-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  margin-top: 1rem;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.empty-desc {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

@media (max-width: 640px) {
  .page-title {
    font-size: 2.25rem;
  }
  
  .overview-content {
    flex-direction: column;
    gap: 1rem;
  }
  
  .stat-main {
    font-size: 2.5rem;
  }
}
</style>