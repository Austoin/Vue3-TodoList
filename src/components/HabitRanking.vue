<script setup>
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'

const habitsStore = useHabitsStore()

const rankedHabits = computed(() => {
  return habitsStore.habits
    .map(habit => ({
      ...habit,
      streak: habitsStore.getHabitStreak(habit.id),
      completionRate: calculateCompletionRate(habit)
    }))
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 5)
})

function calculateCompletionRate(habit) {
  const records = habit.completedDates || []
  const totalDays = 30 // 最近30天
  return Math.round((records.length / totalDays) * 100)
}
</script>

<template>
  <div class="habit-ranking">
    <div v-if="rankedHabits.length > 0" class="ranking-list">
      <div 
        v-for="(habit, index) in rankedHabits" 
        :key="habit.id"
        class="ranking-item"
      >
        <div class="rank-number">
          <span :class="['rank', `rank-${index + 1}`]">{{ index + 1 }}</span>
        </div>
        <div class="habit-icon">{{ habit.icon }}</div>
        <div class="habit-info">
          <h4 class="habit-name">{{ habit.name }}</h4>
          <div class="habit-stats">
            <span class="stat">
              <strong>{{ habit.streak }}</strong> 天连续
            </span>
            <span class="stat-divider">|</span>
            <span class="stat">
              <strong>{{ habit.completionRate }}%</strong> 完成率
            </span>
          </div>
        </div>
        <div class="streak-badge">
          <span class="streak-value">{{ habit.streak }}</span>
          <span class="streak-label">天</span>
        </div>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <p class="empty-text">暂无习惯数据</p>
    </div>
  </div>
</template>

<style scoped>
.habit-ranking {
  width: 100%;
}

.ranking-list {
  display: flex;
  flex-direction: column;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
}

.ranking-item:last-child {
  border-bottom: none;
}

.rank-number {
  width: 32px;
  text-align: center;
}

.rank {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 900;
  color: var(--text-muted);
}

.rank.rank-1 {
  color: var(--text-primary);
  font-size: 1.5rem;
}

.rank.rank-2 {
  color: var(--text-secondary);
}

.rank.rank-3 {
  color: var(--text-tertiary);
}

.habit-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
}

.habit-info {
  flex: 1;
  min-width: 0;
}

.habit-name {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.habit-stats {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.stat strong {
  color: var(--text-secondary);
}

.stat-divider {
  color: var(--border-color);
}

.streak-badge {
  text-align: center;
  padding: 0.5rem 0.75rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
}

.streak-value {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--text-primary);
  display: block;
  line-height: 1;
}

.streak-label {
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.empty-state {
  text-align: center;
  padding: 2rem;
}

.empty-text {
  color: var(--text-muted);
  font-style: italic;
}

@media (max-width: 480px) {
  .ranking-item {
    gap: 0.75rem;
    padding: 0.75rem 0;
  }
  
  .streak-badge {
    display: none;
  }
}
</style>