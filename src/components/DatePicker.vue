<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const getWeekDates = () => {
  const today = new Date()
  const dates = []
  
  // 获取本周的日期（从周日开始）
  const dayOfWeek = today.getDay()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - dayOfWeek)
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    dates.push({
      date: date.toISOString().split('T')[0],
      day: date.getDate(),
      weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
      isToday: date.toISOString().split('T')[0] === new Date().toISOString().split('T')[0]
    })
  }
  
  return dates
}

const weekDates = computed(() => getWeekDates())

const selectDate = (dateStr) => {
  emit('update:modelValue', dateStr)
}

const goToPrevWeek = () => {
  const current = new Date(props.modelValue)
  current.setDate(current.getDate() - 7)
  emit('update:modelValue', current.toISOString().split('T')[0])
}

const goToNextWeek = () => {
  const current = new Date(props.modelValue)
  current.setDate(current.getDate() + 7)
  emit('update:modelValue', current.toISOString().split('T')[0])
}

const goToToday = () => {
  emit('update:modelValue', new Date().toISOString().split('T')[0])
}

const formatMonth = () => {
  const date = new Date(props.modelValue)
  return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })
}
</script>

<template>
  <div class="date-picker">
    <!-- 月份导航 -->
    <div class="picker-header">
      <button class="nav-btn" @click="goToPrevWeek">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10 12L6 8L10 4"/>
        </svg>
      </button>
      <div class="month-display">
        <span class="month-text">{{ formatMonth() }}</span>
        <button class="today-btn" @click="goToToday">今日</button>
      </div>
      <button class="nav-btn" @click="goToNextWeek">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 4L10 8L6 12"/>
        </svg>
      </button>
    </div>

    <!-- 日期网格 -->
    <div class="dates-grid">
      <button
        v-for="item in weekDates"
        :key="item.date"
        :class="['date-item', { 
          selected: modelValue === item.date,
          today: item.isToday
        }]"
        @click="selectDate(item.date)"
      >
        <span class="weekday">{{ item.weekday }}</span>
        <span class="day">{{ item.day }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.date-picker {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1rem;
}

.picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-color);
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

.month-display {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.month-text {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.today-btn {
  padding: 0.25rem 0.625rem;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.today-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-dark);
}

.dates-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.375rem;
}

.date-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.625rem 0.25rem;
  background: var(--bg-card);
  border: 1px solid transparent;
  transition: all var(--transition-fast);
}

.date-item:hover {
  background: var(--bg-secondary);
}

.date-item.selected {
  background: var(--primary-color);
  color: var(--text-inverse);
}

.date-item.today:not(.selected) {
  border-color: var(--accent-color);
}

.weekday {
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.7;
}

.day {
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-weight: 700;
}

@media (max-width: 480px) {
  .date-picker {
    padding: 0.75rem;
  }
  
  .date-item {
    padding: 0.5rem 0.125rem;
  }
  
  .day {
    font-size: 1rem;
  }
}
</style>