<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHabitsStore } from '../stores/habits'
import HabitCalendar from '../components/HabitCalendar.vue'
import EditHabitModal from '../components/EditHabitModal.vue'

const route = useRoute()
const router = useRouter()
const habitsStore = useHabitsStore()

const showEditModal = ref(false)
const showDeleteConfirm = ref(false)

const habit = computed(() => {
  return habitsStore.habits.find(h => h.id === route.params.id)
})

const currentStreak = computed(() => {
  if (!habit.value) return 0
  return habitsStore.getHabitStreak(habit.value.id)
})

const bestStreak = computed(() => {
  if (!habit.value) return 0
  return habitsStore.getBestStreak(habit.value.id)
})

const totalCompletions = computed(() => {
  if (!habit.value) return 0
  return (habit.value.completedDates || []).length
})

const completionRate = computed(() => {
  if (!habit.value) return 0
  const daysSinceCreation = Math.max(1, Math.floor(
    (new Date() - new Date(habit.value.createdAt)) / (1000 * 60 * 60 * 24)
  ))
  return Math.round((totalCompletions.value / daysSinceCreation) * 100)
})

const getCategoryLabel = (category) => {
  const labels = {
    health: '健康',
    learning: '学习',
    fitness: '运动',
    mindfulness: '正念',
    productivity: '效率',
    social: '社交',
    creativity: '创意',
    finance: '财务',
    other: '其他'
  }
  return labels[category] || category
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const deleteHabit = () => {
  if (habit.value) {
    habitsStore.deleteHabit(habit.value.id)
    router.push('/')
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  if (!habit.value) {
    router.push('/')
  }
})
</script>

<template>
  <div v-if="habit" class="habit-detail">
    <!-- 返回按钮 -->
    <button class="back-btn" @click="goBack">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10 12L6 8L10 4"/>
      </svg>
      返回
    </button>

    <!-- 报纸风格头部 -->
    <header class="detail-header">
      <div class="header-top">
        <span class="category-tag">■ {{ getCategoryLabel(habit.category) }}</span>
        <span class="date-tag">创建于 {{ formatDate(habit.createdAt) }}</span>
      </div>
      <div class="header-divider"></div>
      
      <div class="habit-title-section">
        <span class="habit-icon">{{ habit.icon }}</span>
        <div class="title-content">
          <h1 class="habit-title">{{ habit.name }}</h1>
          <p class="habit-frequency">{{ habit.frequency === 'daily' ? '每日习惯' : '每周习惯' }}</p>
        </div>
      </div>
      
      <div class="header-divider thick"></div>
    </header>

    <!-- 核心统计数据 -->
    <section class="stats-section">
      <div class="stats-grid">
        <div class="stat-box main">
          <span class="stat-value">{{ currentStreak }}</span>
          <span class="stat-unit">天</span>
          <span class="stat-label">当前连续</span>
        </div>
        <div class="stat-box">
          <span class="stat-value">{{ bestStreak }}</span>
          <span class="stat-unit">天</span>
          <span class="stat-label">最佳记录</span>
        </div>
        <div class="stat-box">
          <span class="stat-value">{{ totalCompletions }}</span>
          <span class="stat-unit">次</span>
          <span class="stat-label">总完成</span>
        </div>
        <div class="stat-box">
          <span class="stat-value">{{ completionRate }}</span>
          <span class="stat-unit">%</span>
          <span class="stat-label">完成率</span>
        </div>
      </div>
    </section>

    <!-- 日历视图 -->
    <section class="calendar-section">
      <div class="section-header">
        <h2 class="section-title">完成记录</h2>
        <span class="section-subtitle">Completion History</span>
      </div>
      <HabitCalendar :habitId="habit.id" />
    </section>

    <!-- 操作按钮 -->
    <section class="actions-section">
      <button class="btn btn-secondary" @click="showEditModal = true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11.5 2.5L13.5 4.5L5 13H3V11L11.5 2.5Z"/>
        </svg>
        编辑习惯
      </button>
      <button class="btn btn-danger" @click="showDeleteConfirm = true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 4H13M6 4V3C6 2.5 6.5 2 7 2H9C9.5 2 10 2.5 10 3V4M12 4V13C12 13.5 11.5 14 11 14H5C4.5 14 4 13.5 4 13V4"/>
        </svg>
        删除习惯
      </button>
    </section>

    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteConfirm" class="modal-backdrop" @click.self="showDeleteConfirm = false">
      <div class="confirm-modal">
        <h3 class="confirm-title">确认删除</h3>
        <p class="confirm-text">确定要删除习惯"{{ habit.name }}"吗？此操作无法撤销。</p>
        <div class="confirm-actions">
          <button class="btn btn-secondary" @click="showDeleteConfirm = false">取消</button>
          <button class="btn btn-danger" @click="deleteHabit">确认删除</button>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <EditHabitModal 
      v-if="showEditModal" 
      :habit="habit"
      @close="showEditModal = false"
    />
  </div>
</template>

<style scoped>
.habit-detail {
  max-width: 800px;
  margin: 0 auto;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: none;
  border: none;
  margin-bottom: 1rem;
  transition: color var(--transition-fast);
}

.back-btn:hover {
  color: var(--text-primary);
}

/* 报纸风格头部 */
.detail-header {
  margin-bottom: 2rem;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
}

.category-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-primary);
}

.date-tag {
  font-size: 0.75rem;
  color: var(--text-tertiary);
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

.habit-title-section {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem 0;
}

.habit-icon {
  font-size: 3rem;
  line-height: 1;
}

.title-content {
  flex: 1;
}

.habit-title {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.1;
  margin-bottom: 0.5rem;
}

.habit-frequency {
  font-size: 1rem;
  color: var(--text-tertiary);
  font-style: italic;
}

/* 统计数据 */
.stats-section {
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 2px solid var(--border-dark);
}

.stat-box {
  text-align: center;
  padding: 1.5rem 1rem;
  border-right: 1px solid var(--border-color);
  background: var(--bg-card);
}

.stat-box:last-child {
  border-right: none;
}

.stat-box.main {
  background: var(--bg-secondary);
}

.stat-box.main .stat-value {
  color: var(--accent-color);
}

.stat-value {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1;
}

.stat-unit {
  font-size: 1rem;
  color: var(--text-tertiary);
  margin-left: 0.125rem;
}

.stat-label {
  display: block;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-top: 0.5rem;
}

/* 日历区域 */
.calendar-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-color);
}

.section-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.section-subtitle {
  font-family: var(--font-serif);
  font-size: 0.875rem;
  font-style: italic;
  color: var(--text-tertiary);
}

/* 操作按钮 */
.actions-section {
  display: flex;
  gap: 1rem;
}

.btn-danger {
  background: transparent;
  color: var(--accent-color);
  border: 2px solid var(--accent-color);
}

.btn-danger:hover {
  background: var(--accent-color);
  color: var(--text-inverse);
}

/* 确认弹窗 */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.confirm-modal {
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  padding: 2rem;
  max-width: 400px;
  width: 100%;
  text-align: center;
}

.confirm-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.confirm-text {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.confirm-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

@media (max-width: 640px) {
  .habit-title {
    font-size: 1.75rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stat-box {
    border-bottom: 1px solid var(--border-color);
  }
  
  .stat-box:nth-child(2) {
    border-right: none;
  }
  
  .stat-box:nth-child(3),
  .stat-box:nth-child(4) {
    border-bottom: none;
  }
  
  .stat-value {
    font-size: 2rem;
  }
  
  .actions-section {
    flex-direction: column;
  }
}
</style>