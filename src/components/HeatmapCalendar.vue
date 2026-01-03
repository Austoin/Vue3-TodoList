<script setup>
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'

const habitsStore = useHabitsStore()

const getCalendarData = () => {
  const data = []
  const today = new Date()
  const startDate = new Date(today)
  startDate.setDate(startDate.getDate() - 90) // 显示最近90天
  
  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0]
    const completions = habitsStore.habits.reduce((count, habit) => {
      return count + (habitsStore.isHabitCompletedOnDate(habit.id, dateStr) ? 1 : 0)
    }, 0)
    
    data.push({
      date: dateStr,
      count: completions,
      level: getLevel(completions)
    })
  }
  
  return data
}

const getLevel = (count) => {
  if (count === 0) return 0
  if (count <= 1) return 1
  if (count <= 2) return 2
  if (count <= 3) return 3
  return 4
}

const calendarData = computed(() => getCalendarData())

const weeks = computed(() => {
  const result = []
  let week = []
  
  calendarData.value.forEach((day, index) => {
    const dayOfWeek = new Date(day.date).getDay()
    
    if (index === 0 && dayOfWeek !== 0) {
      // 填充第一周前面的空白
      for (let i = 0; i < dayOfWeek; i++) {
        week.push(null)
      }
    }
    
    week.push(day)
    
    if (dayOfWeek === 6 || index === calendarData.value.length - 1) {
      result.push(week)
      week = []
    }
  })
  
  return result
})

const months = computed(() => {
  const result = []
  let currentMonth = ''
  
  calendarData.value.forEach((day, index) => {
    const month = new Date(day.date).toLocaleDateString('zh-CN', { month: 'short' })
    if (month !== currentMonth) {
      result.push({ month, index })
      currentMonth = month
    }
  })
  
  return result
})

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>

<template>
  <div class="heatmap-calendar">
    <!-- 图例 -->
    <div class="legend">
      <span class="legend-label">少</span>
      <div class="legend-items">
        <div class="legend-item level-0"></div>
        <div class="legend-item level-1"></div>
        <div class="legend-item level-2"></div>
        <div class="legend-item level-3"></div>
        <div class="legend-item level-4"></div>
      </div>
      <span class="legend-label">多</span>
    </div>

    <!-- 日历网格 -->
    <div class="calendar-container">
      <!-- 星期标签 -->
      <div class="weekday-labels">
        <span>日</span>
        <span>一</span>
        <span>二</span>
        <span>三</span>
        <span>四</span>
        <span>五</span>
        <span>六</span>
      </div>
      
      <!-- 热力图网格 -->
      <div class="calendar-grid">
        <div 
          v-for="(week, weekIndex) in weeks" 
          :key="weekIndex" 
          class="week-column"
        >
          <div
            v-for="(day, dayIndex) in week"
            :key="dayIndex"
            :class="['day-cell', day ? `level-${day.level}` : 'empty']"
            :title="day ? `${formatDate(day.date)}: ${day.count} 次完成` : ''"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.heatmap-calendar {
  width: 100%;
}

.legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.legend-label {
  font-size: 0.6875rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.legend-items {
  display: flex;
  gap: 3px;
}

.legend-item {
  width: 12px;
  height: 12px;
  border: 1px solid var(--border-color);
}

.calendar-container {
  overflow-x: auto;
}

.weekday-labels {
  display: none;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  margin-bottom: 0.5rem;
}

.weekday-labels span {
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--text-muted);
  text-align: center;
}

.calendar-grid {
  display: flex;
  gap: 3px;
}

.week-column {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.day-cell {
  width: 12px;
  height: 12px;
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.day-cell:hover:not(.empty) {
  border-color: var(--border-dark);
  transform: scale(1.2);
}

.day-cell.empty {
  visibility: hidden;
}

/* 报纸风格 - 黑白灰色阶 */
.level-0 {
  background: var(--bg-secondary);
}

.level-1 {
  background: #d4d4d4;
}

.level-2 {
  background: #a3a3a3;
}

.level-3 {
  background: #525252;
}

.level-4 {
  background: var(--primary-color);
}

@media (max-width: 640px) {
  .day-cell,
  .legend-item {
    width: 10px;
    height: 10px;
  }
}
</style>