<script setup>
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'
import { useRouter } from 'vue-router'
import ProgressRing from './ProgressRing.vue'

const props = defineProps({
  habit: {
    type: Object,
    required: true
  },
  selectedDate: {
    type: String,
    required: true
  }
})

const habitsStore = useHabitsStore()
const router = useRouter()

const isCompleted = computed(() => {
  return habitsStore.isHabitCompletedOnDate(props.habit.id, props.selectedDate)
})

const currentStreak = computed(() => {
  return habitsStore.getHabitStreak(props.habit.id)
})

const weekProgress = computed(() => {
  return habitsStore.getWeekProgress(props.habit.id)
})

const completedDays = computed(() => {
  return weekProgress.value.filter(d => d.completed).length
})

const toggleComplete = () => {
  habitsStore.toggleHabitCompletion(props.habit.id, props.selectedDate)
}

const goToDetail = () => {
  router.push(`/habit/${props.habit.id}`)
}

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
</script>

<template>
  <article :class="['habit-card', { completed: isCompleted }]" @click="goToDetail">
    <!-- 左侧完成按钮 -->
    <button 
      class="complete-btn"
      :class="{ checked: isCompleted }"
      @click.stop="toggleComplete"
    >
      <svg v-if="isCompleted" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>

    <!-- 中间内容 -->
    <div class="card-content">
      <div class="card-header">
        <span class="habit-icon">{{ habit.icon }}</span>
        <div class="habit-info">
          <h3 class="habit-name">{{ habit.name }}</h3>
          <div class="habit-meta">
            <span class="category-badge">{{ getCategoryLabel(habit.category) }}</span>
            <span class="meta-separator">·</span>
            <span class="frequency">{{ habit.frequency === 'daily' ? '每日' : '每周' }}</span>
          </div>
        </div>
      </div>
      
      <!-- 周进度指示器 -->
      <div class="week-progress">
        <div 
          v-for="(day, index) in weekProgress" 
          :key="index"
          :class="['day-dot', { 
            completed: day.completed,
            today: day.isToday
          }]"
          :title="day.date"
        >
          <span class="day-label">{{ ['日', '一', '二', '三', '四', '五', '六'][index] }}</span>
        </div>
      </div>
    </div>

    <!-- 右侧统计 -->
    <div class="card-stats">
      <div class="streak-info">
        <span class="streak-number">{{ currentStreak }}</span>
        <span class="streak-label">连续天数</span>
      </div>
    </div>

    <!-- 完成状态标记 -->
    <div v-if="isCompleted" class="completed-mark">
      <span>已完成</span>
    </div>
  </article>
</template>

<style scoped>
.habit-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.habit-card:hover {
  border-color: var(--border-dark);
}

.habit-card.completed {
  background: var(--bg-secondary);
}

/* 完成按钮 */
.complete-btn {
  width: 28px;
  height: 28px;
  border: 2px solid var(--border-color);
  background: var(--bg-card);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all var(--transition-fast);
  color: var(--text-inverse);
}

.complete-btn:hover {
  border-color: var(--border-dark);
}

.complete-btn.checked {
  background: var(--primary-color);
  border-color: var(--primary-color);
}

/* 卡片内容 */
.card-content {
  flex: 1;
  min-width: 0;
}

.card-header {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.habit-icon {
  font-size: 1.5rem;
  line-height: 1;
}

.habit-info {
  flex: 1;
  min-width: 0;
}

.habit-name {
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
  line-height: 1.3;
}

.habit-card.completed .habit-name {
  text-decoration: line-through;
  color: var(--text-tertiary);
}

.habit-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.category-badge {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.meta-separator {
  color: var(--border-color);
}

/* 周进度 */
.week-progress {
  display: flex;
  gap: 0.5rem;
}

.day-dot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.day-dot::before {
  content: '';
  width: 8px;
  height: 8px;
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  transition: all var(--transition-fast);
}

.day-dot.completed::before {
  background: var(--primary-color);
  border-color: var(--primary-color);
}

.day-dot.today::before {
  border-color: var(--accent-color);
  border-width: 2px;
}

.day-label {
  font-size: 0.625rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

/* 右侧统计 */
.card-stats {
  text-align: center;
  padding-left: 1rem;
  border-left: 1px solid var(--border-color);
}

.streak-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.streak-number {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
}

.streak-label {
  font-size: 0.625rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 0.25rem;
}

/* 完成标记 */
.completed-mark {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem 0.5rem;
  background: var(--success-light);
  color: var(--success-color);
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 480px) {
  .habit-card {
    padding: 1rem;
  }
  
  .card-stats {
    display: none;
  }
  
  .week-progress {
    gap: 0.375rem;
  }
}
</style>