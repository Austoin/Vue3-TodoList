<script setup>
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'

const props = defineProps({
  period: {
    type: String,
    default: 'week'
  }
})

const habitsStore = useHabitsStore()

const chartData = computed(() => {
  const days = props.period === 'week' ? 7 : props.period === 'month' ? 30 : 12
  const data = []
  const today = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    const completions = habitsStore.habits.reduce((count, habit) => {
      return count + (habitsStore.isHabitCompletedOnDate(habit.id, dateStr) ? 1 : 0)
    }, 0)
    
    data.push({
      date: dateStr,
      label: props.period === 'year' 
        ? date.toLocaleDateString('zh-CN', { month: 'short' })
        : date.getDate().toString(),
      value: completions
    })
  }
  
  return data
})

const maxValue = computed(() => {
  return Math.max(...chartData.value.map(d => d.value), 1)
})

const chartHeight = 160
const chartWidth = computed(() => chartData.value.length * 40)

const getBarHeight = (value) => {
  return (value / maxValue.value) * chartHeight
}

const getY = (value) => {
  return chartHeight - getBarHeight(value)
}
</script>

<template>
  <div class="trend-chart">
    <div class="chart-container">
      <svg :width="chartWidth" :height="chartHeight + 30" class="chart-svg">
        <!-- Y轴网格线 -->
        <line 
          v-for="i in 4" 
          :key="'grid-' + i"
          x1="0"
          :y1="chartHeight - (chartHeight / 4) * i"
          :x2="chartWidth"
          :y2="chartHeight - (chartHeight / 4) * i"
          class="grid-line"
        />
        
        <!-- 柱状图 -->
        <g v-for="(item, index) in chartData" :key="index">
          <rect
            :x="index * 40 + 8"
            :y="getY(item.value)"
            width="24"
            :height="getBarHeight(item.value)"
            class="bar"
          />
          <text
            :x="index * 40 + 20"
            :y="chartHeight + 18"
            class="label"
            text-anchor="middle"
          >
            {{ item.label }}
          </text>
        </g>
        
        <!-- 基线 -->
        <line 
          x1="0" 
          :y1="chartHeight" 
          :x2="chartWidth" 
          :y2="chartHeight" 
          class="baseline"
        />
      </svg>
    </div>
    
    <!-- 图表说明 -->
    <div class="chart-footer">
      <span class="footer-text">每日完成习惯数量</span>
    </div>
  </div>
</template>

<style scoped>
.trend-chart {
  width: 100%;
}

.chart-container {
  overflow-x: auto;
  padding-bottom: 0.5rem;
}

.chart-svg {
  display: block;
  min-width: 100%;
}

.grid-line {
  stroke: var(--border-color);
  stroke-width: 1;
  stroke-dasharray: 4, 4;
}

.bar {
  fill: var(--primary-color);
  transition: fill var(--transition-fast);
}

.bar:hover {
  fill: var(--accent-color);
}

.baseline {
  stroke: var(--border-dark);
  stroke-width: 2;
}

.label {
  font-family: var(--font-sans);
  font-size: 0.625rem;
  font-weight: 600;
  fill: var(--text-muted);
  text-transform: uppercase;
}

.chart-footer {
  text-align: center;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-color);
  margin-top: 0.75rem;
}

.footer-text {
  font-size: 0.6875rem;
  font-style: italic;
  color: var(--text-tertiary);
}
</style>