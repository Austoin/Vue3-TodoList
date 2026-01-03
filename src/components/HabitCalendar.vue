<script setup>
import { ref, computed } from 'vue'
import { useHabitsStore } from '../stores/habits'

const props = defineProps({
  habitId: {
    type: String,
    required: true
  }
})

const habitsStore = useHabitsStore()
const currentMonth = ref(new Date())

const monthName = computed(() => {
  return currentMonth.value.toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: 'long' 
  })
})

const calendarDays = computed(() => {
  const year = currentMonth.value.getFullYear()
  const month = currentMonth.value.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  
  const days = []
  
  // 填充月初空白
  const startPadding = firstDay.getDay()
  for (let i = 0; i < startPadding; i++) {
    days.push({ date: null, day: null })
  }
  
  // 填充日期
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d)
    const dateStr = date.toISOString().split('T')[0]
    const isCompleted = habitsStore.isHabitCompletedOnDate(props.habitId, dateStr)
    const isToday = dateStr === new Date().toISOString().split('T')[0]
    const isFuture = date > new Date()
    
    days.push({
      date: dateStr,
      day: d,
      isCompleted,
      isToday,
      isFuture
    })
  }
  
  return days
})

const prevMonth = () => {
  const newDate = new Date(currentMonth.value)
  newDate.setMonth(newDate.getMonth() - 1)
  currentMonth.value = newDate
}

const nextMonth = () => {
  const newDate = new Date(currentMonth.value)
  newDate.setMonth(newDate.getMonth() + 1)
  currentMonth.value = newDate
}

const toggleCompletion = (dateStr) => {
  if (!dateStr) return
  const date = new Date(dateStr)
  if (date > new Date()) return // 不能标记未来日期
  
  habitsStore.toggleHabitCompletion(props.habitId, dateStr)
}
</script>

<template>
  <div class="habit-calendar">
    <!-- 月份导航 -->
    <div class="calendar-header">
      <button class="nav-btn" @click="prevMonth">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10 12L6 8L10 4"/>
        </svg>
      </button>
      <h3 class="month-title">{{ monthName }}</h3>
      <button class="nav-btn" @click="nextMonth">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 4L10 8L6 12"/>
        </svg>
      </button>
    </div>

    <!-- 星期标题 -->
    <div class="weekday-header">
      <span v-for="day in ['日', '一', '二', '三', '四', '五', '六']" :key="day">
        {{ day }}
      </span>
    </div>

    <!-- 日历网格 -->
    <div class="calendar-grid">
      <div
        v-for="(day, index) in calendarDays"
        :key="index"
        :class="['calendar-day', {
          empty: !day.date,
          completed: day.isCompleted,
          today: day.isToday,
          future: day.isFuture
        }]"
        @click="toggleCompletion(day.date)"
      >
        <span v-if="day.day" class="day-number">{{ day.day }}</span>
        <span v-if="day.isCompleted" class="check-mark">✓</span>
      </div>
    </div>

    <!-- 图例 -->
    <div class="calendar-legend">
      <div class="legend-item">
        <span class="legend-dot completed"></span>
        <span class="legend-text">已完成</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot today"></span>
        <span class="legend-text">今日</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.habit-calendar {
  width: 100%;
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.nav-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  transition: all var(--transition-fast);
}

.nav-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-dark);
}

.month-title {
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
}

.weekday-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-color);
}

.weekday-header span {
  text-align: center;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.calendar-day:hover:not(.empty):not(.future) {
  border-color: var(--border-dark);
}

.calendar-day.empty {
  background: transparent;
  border-color: transparent;
  cursor: default;
}

.calendar-day.future {
  opacity: 0.4;
  cursor: not-allowed;
}

.calendar-day.today {
  border-color: var(--accent-color);
  border-width: 2px;
}

.calendar-day.completed {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-inverse);
}

.day-number {
  font-family: var(--font-serif);
  font-size: 0.875rem;
  font-weight: 600;
}

.check-mark {
  font-size: 0.625rem;
  position: absolute;
  bottom: 2px;
}

.calendar-legend {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border: 1px solid var(--border-color);
}

.legend-dot.completed {
  background: var(--primary-color);
  border-color: var(--primary-color);
}

.legend-dot.today {
  border-color: var(--accent-color);
  border-width: 2px;
}

.legend-text {
  font-size: 0.6875rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 480px) {
  .day-number {
    font-size: 0.75rem;
  }
  
  .check-mark {
    display: none;
  }
}
</style>