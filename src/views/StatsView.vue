<script setup>
import { ref, computed } from 'vue'
import { useHabitsStore } from '../stores/habits'
import StatsCard from '../components/StatsCard.vue'
import HeatmapCalendar from '../components/HeatmapCalendar.vue'
import TrendChart from '../components/TrendChart.vue'
import HabitRanking from '../components/HabitRanking.vue'

const habitsStore = useHabitsStore()
const selectedPeriod = ref('week')

const periods = [
  { id: 'week', name: '本周' },
  { id: 'month', name: '本月' },
  { id: 'year', name: '今年' }
]

const stats = computed(() => {
  const habits = habitsStore.habits
  const today = new Date()
  
  let totalCompletions = 0
  let totalPossible = 0
  let currentStreak = 0
  let bestStreak = 0
  
  habits.forEach(habit => {
    const streak = habitsStore.getHabitStreak(habit.id)
    if (streak > bestStreak) bestStreak = streak
    currentStreak = Math.max(currentStreak, streak)
    
    // 计算完成率
    const records = habit.completedDates || []
    totalCompletions += records.length
  })
  
  // 根据选择的时间段计算
  const daysInPeriod = selectedPeriod.value === 'week' ? 7 : 
                       selectedPeriod.value === 'month' ? 30 : 365
  totalPossible = habits.length * daysInPeriod
  
  const completionRate = totalPossible > 0 
    ? Math.round((totalCompletions / totalPossible) * 100) 
    : 0
  
  return {
    totalHabits: habits.length,
    totalCompletions,
    completionRate,
    currentStreak,
    bestStreak
  }
})

const getCurrentDate = () => {
  return new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>

<template>
  <div class="stats-view">
    <!-- 报纸风格头部 -->
    <header class="page-header">
      <div class="header-top">
        <span class="section-tag">■ 数据分析</span>
        <span class="date-tag">{{ getCurrentDate() }}</span>
      </div>
      <div class="header-divider"></div>
      <h1 class="page-title">统计报告</h1>
      <p class="page-subtitle">Statistics Report</p>
      <div class="header-divider thick"></div>
    </header>

    <!-- 时间段选择 -->
    <div class="period-selector">
      <button
        v-for="period in periods"
        :key="period.id"
        :class="['period-btn', { active: selectedPeriod === period.id }]"
        @click="selectedPeriod = period.id"
      >
        {{ period.name }}
      </button>
    </div>

    <!-- 核心数据 - 报纸风格大数字展示 -->
    <section class="key-stats">
      <div class="stat-item main">
        <span class="stat-value">{{ stats.completionRate }}</span>
        <span class="stat-unit">%</span>
        <span class="stat-label">完成率</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.currentStreak }}</span>
        <span class="stat-unit">天</span>
        <span class="stat-label">当前连续</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.bestStreak }}</span>
        <span class="stat-unit">天</span>
        <span class="stat-label">最佳记录</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.totalCompletions }}</span>
        <span class="stat-unit">次</span>
        <span class="stat-label">总打卡</span>
      </div>
    </section>

    <!-- 统计卡片网格 -->
    <section class="stats-grid">
      <StatsCard
        title="活跃习惯"
        :value="stats.totalHabits"
        unit="个"
        icon="📋"
      />
      <StatsCard
        title="本周完成"
        :value="stats.totalCompletions"
        unit="次"
        icon="✓"
      />
      <StatsCard
        title="平均每日"
        :value="Math.round(stats.totalCompletions / 7)"
        unit="次"
        icon="📊"
      />
      <StatsCard
        title="完成率"
        :value="stats.completionRate"
        unit="%"
        icon="🎯"
      />
    </section>

    <!-- 热力图日历 -->
    <section class="chart-section">
      <div class="section-header">
        <h2 class="section-title">活动热力图</h2>
        <span class="section-subtitle">Activity Heatmap</span>
      </div>
      <div class="chart-container">
        <HeatmapCalendar />
      </div>
    </section>

    <!-- 趋势图表 -->
    <section class="chart-section">
      <div class="section-header">
        <h2 class="section-title">完成趋势</h2>
        <span class="section-subtitle">Completion Trend</span>
      </div>
      <div class="chart-container">
        <TrendChart :period="selectedPeriod" />
      </div>
    </section>

    <!-- 习惯排名 -->
    <section class="chart-section">
      <div class="section-header">
        <h2 class="section-title">习惯排行</h2>
        <span class="section-subtitle">Habit Ranking</span>
      </div>
      <HabitRanking />
    </section>
  </div>
</template>

<style scoped>
.stats-view {
  max-width: 900px;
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
}

.section-tag {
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

.page-title {
  font-family: var(--font-serif);
  font-size: 2.5rem;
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

/* 时间段选择器 */
.period-selector {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.period-btn {
  padding: 0.5rem 1.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.period-btn:hover {
  border-color: var(--border-dark);
  color: var(--text-primary);
}

.period-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-inverse);
}

/* 核心数据展示 */
.key-stats {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 1.5rem;
  padding: 2rem;
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  margin-bottom: 2rem;
}

.stat-item {
  text-align: center;
}

.stat-item.main .stat-value {
  font-size: 4rem;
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
  font-family: var(--font-serif);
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

.stat-divider {
  width: 1px;
  height: 60px;
  background: var(--border-color);
}

/* 统计卡片网格 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

/* 图表区域 */
.chart-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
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

.chart-container {
  min-height: 200px;
}

@media (max-width: 768px) {
  .key-stats {
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.5rem;
  }
  
  .stat-divider {
    display: none;
  }
  
  .stat-item {
    flex: 1;
    min-width: 80px;
  }
  
  .stat-item.main .stat-value {
    font-size: 3rem;
  }
  
  .stat-value {
    font-size: 2rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .key-stats {
    padding: 1rem;
  }
  
  .stat-item.main .stat-value {
    font-size: 2.5rem;
  }
  
  .stat-value {
    font-size: 1.75rem;
  }
}
</style>