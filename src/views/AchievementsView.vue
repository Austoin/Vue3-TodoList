<script>
import { ref, computed, onMounted } from 'vue'
import { useAchievementsStore, achievementCategories } from '../stores/achievements'

export default {
  name: 'AchievementsView',
  setup() {
    const achievementsStore = useAchievementsStore()
    const selectedCategory = ref('all')
    const selectedAchievement = ref(null)

    const filteredAchievements = computed(() => {
      return achievementsStore.getAchievementsByCategory(selectedCategory.value)
    })

    const unlockedCount = computed(() => achievementsStore.stats.unlocked)
    const totalCount = computed(() => achievementsStore.stats.total)
    const progressPercentage = computed(() => achievementsStore.stats.percentage)

    const formatDate = (dateStr) => {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    const showDetail = (achievement) => {
      selectedAchievement.value = achievement
    }

    const closeDetail = () => {
      selectedAchievement.value = null
    }

    const getCurrentDate = () => {
      return new Date().toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    // 页面加载时检查成就
    onMounted(() => {
      achievementsStore.checkAndUnlockAchievements()
    })

    return {
      achievementsStore,
      achievementCategories,
      selectedCategory,
      selectedAchievement,
      filteredAchievements,
      unlockedCount,
      totalCount,
      progressPercentage,
      formatDate,
      showDetail,
      closeDetail,
      getCurrentDate
    }
  }
}
</script>

<template>
  <div class="achievements-view">
    <!-- 报纸风格头部 -->
    <header class="page-header">
      <div class="header-top">
        <span class="section-tag">■ 成就系统</span>
        <span class="date-tag">{{ getCurrentDate() }}</span>
      </div>
      <div class="header-divider"></div>
      <h1 class="page-title">荣誉殿堂</h1>
      <p class="page-subtitle">Hall of Achievements</p>
      <div class="header-divider thick"></div>
    </header>

    <!-- 总进度展示 -->
    <section class="progress-section">
      <div class="progress-content">
        <div class="progress-stats">
          <span class="progress-number">{{ unlockedCount }}</span>
          <span class="progress-separator">/</span>
          <span class="progress-total">{{ totalCount }}</span>
        </div>
        <p class="progress-label">已解锁成就</p>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${progressPercentage}%` }"></div>
        </div>
        <span class="progress-percentage">{{ progressPercentage }}%</span>
      </div>
    </section>

    <!-- 分类筛选 -->
    <div class="category-tabs">
      <button
        v-for="category in achievementCategories"
        :key="category.id"
        :class="['category-tab', { active: selectedCategory === category.id }]"
        @click="selectedCategory = category.id"
      >
        <span class="tab-icon">{{ category.icon }}</span>
        <span class="tab-name">{{ category.name }}</span>
      </button>
    </div>

    <!-- 成就列表 -->
    <div class="achievements-grid">
      <article
        v-for="achievement in filteredAchievements"
        :key="achievement.id"
        :class="['achievement-card', { unlocked: achievement.unlocked }]"
        @click="showDetail(achievement)"
      >
        <div class="achievement-icon">
          <span :class="{ locked: !achievement.unlocked }">
            {{ achievement.icon }}
          </span>
          <div v-if="achievement.unlocked" class="unlocked-badge">✓</div>
        </div>
        <div class="achievement-info">
          <h3 class="achievement-name">{{ achievement.name }}</h3>
          <p class="achievement-desc">{{ achievement.description }}</p>
        </div>
        <div class="achievement-progress" v-if="!achievement.unlocked">
          <div class="mini-progress-bar">
            <div 
              class="mini-progress-fill"
              :style="{ width: `${achievement.progress.percentage}%` }"
            ></div>
          </div>
          <span class="progress-text">
            {{ achievement.progress.current }}/{{ achievement.progress.required }}
          </span>
        </div>
        <div v-else class="unlocked-date">
          {{ formatDate(achievement.unlockedAt) }}
        </div>
      </article>
    </div>

    <!-- 空状态 -->
    <div v-if="filteredAchievements.length === 0" class="empty-state">
      <div class="empty-icon">🎯</div>
      <h3 class="empty-title">暂无成就</h3>
      <p class="empty-desc">该分类下暂无成就</p>
    </div>

    <!-- 成就详情弹窗 -->
    <div 
      v-if="selectedAchievement" 
      class="modal-backdrop"
      @click.self="closeDetail"
    >
      <div class="achievement-detail-modal">
        <button class="close-btn" @click="closeDetail">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="15" y1="5" x2="5" y2="15"/>
            <line x1="5" y1="5" x2="15" y2="15"/>
          </svg>
        </button>
        
        <div class="detail-header">
          <div class="header-line"></div>
          <div :class="['detail-icon', { unlocked: selectedAchievement.unlocked }]">
            {{ selectedAchievement.icon }}
          </div>
          <h2 class="detail-name">{{ selectedAchievement.name }}</h2>
          <p class="detail-desc">{{ selectedAchievement.description }}</p>
        </div>

        <div class="detail-content">
          <div class="detail-status">
            <span 
              :class="['status-badge', selectedAchievement.unlocked ? 'unlocked' : 'locked']"
            >
              {{ selectedAchievement.unlocked ? '■ 已解锁' : '□ 未解锁' }}
            </span>
          </div>

          <div v-if="selectedAchievement.unlocked" class="unlock-info">
            <div class="info-item">
              <span class="info-label">解锁时间</span>
              <span class="info-value">{{ formatDate(selectedAchievement.unlockedAt) }}</span>
            </div>
          </div>

          <div v-else class="progress-info">
            <div class="info-item">
              <span class="info-label">当前进度</span>
              <span class="info-value">
                {{ selectedAchievement.progress.current }} / {{ selectedAchievement.progress.required }}
              </span>
            </div>
            <div class="detail-progress-bar">
              <div 
                class="progress-fill"
                :style="{ width: `${selectedAchievement.progress.percentage}%` }"
              ></div>
            </div>
            <p class="progress-hint">
              还需要 {{ selectedAchievement.progress.required - selectedAchievement.progress.current }} 
              {{ selectedAchievement.type === 'streak' ? '天' : 
                 selectedAchievement.type === 'habit_count' ? '个习惯' : 
                 selectedAchievement.type === 'total_completions' ? '次打卡' : '天' }}
            </p>
          </div>
        </div>

        <div class="detail-footer">
          <button class="btn btn-secondary" @click="closeDetail">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.achievements-view {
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

/* 进度展示 */
.progress-section {
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  padding: 2rem;
  margin-bottom: 2rem;
  text-align: center;
}

.progress-stats {
  font-family: var(--font-serif);
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1;
  margin-bottom: 0.5rem;
}

.progress-number {
  color: var(--accent-color);
}

.progress-separator {
  color: var(--text-muted);
  margin: 0 0.25rem;
}

.progress-total {
  color: var(--text-primary);
}

.progress-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-tertiary);
  margin-bottom: 1rem;
}

.progress-bar {
  height: 8px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  max-width: 300px;
  margin: 0 auto;
}

.progress-fill {
  height: 100%;
  background: var(--primary-color);
  transition: width 0.5s ease;
}

.progress-percentage {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 0.5rem;
}

/* 分类标签 */
.category-tabs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
  -webkit-overflow-scrolling: touch;
}

.category-tab {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.625rem 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.category-tab:hover {
  border-color: var(--border-dark);
  color: var(--text-primary);
}

.category-tab.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-inverse);
}

.tab-icon {
  font-size: 1rem;
}

/* 成就网格 */
.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.achievement-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.achievement-card:hover {
  border-color: var(--border-dark);
}

.achievement-card.unlocked {
  border-left: 4px solid var(--success-color);
}

.achievement-icon {
  position: relative;
  width: 56px;
  height: 56px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
}

.achievement-card.unlocked .achievement-icon {
  background: var(--success-light);
  border-color: var(--success-color);
}

.achievement-icon .locked {
  filter: grayscale(100%);
  opacity: 0.4;
}

.unlocked-badge {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 20px;
  height: 20px;
  background: var(--success-color);
  color: var(--text-inverse);
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.achievement-info {
  flex: 1;
}

.achievement-name {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.achievement-desc {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* 进度条 */
.achievement-progress {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mini-progress-bar {
  flex: 1;
  height: 6px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
}

.mini-progress-fill {
  height: 100%;
  background: var(--primary-color);
  transition: width 0.3s ease;
}

.achievement-progress .progress-text {
  font-size: 0.75rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.unlocked-date {
  font-size: 0.75rem;
  color: var(--success-color);
  font-weight: 600;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.empty-desc {
  color: var(--text-secondary);
}

/* 详情弹窗 */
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

.achievement-detail-modal {
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  width: 100%;
  max-width: 400px;
  position: relative;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  z-index: 1;
  transition: color var(--transition-fast);
}

.close-btn:hover {
  color: var(--text-primary);
}

.detail-header {
  padding: 2rem;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
}

.header-line {
  width: 60px;
  height: 3px;
  background: var(--primary-color);
  margin: 0 auto 1.5rem;
}

.detail-icon {
  width: 80px;
  height: 80px;
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  margin: 0 auto 1rem;
}

.detail-icon.unlocked {
  background: var(--success-light);
  border-color: var(--success-color);
}

.detail-icon:not(.unlocked) {
  filter: grayscale(100%);
  opacity: 0.5;
}

.detail-name {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.detail-desc {
  color: var(--text-secondary);
}

.detail-content {
  padding: 1.5rem;
}

.detail-status {
  text-align: center;
  margin-bottom: 1.5rem;
}

.status-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.status-badge.unlocked {
  background: var(--success-light);
  color: var(--success-color);
}

.status-badge.locked {
  background: var(--bg-tertiary);
  color: var(--text-secondary);
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-color);
}

.info-label {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.info-value {
  font-weight: 600;
  color: var(--text-primary);
}

.detail-progress-bar {
  height: 8px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  margin: 1rem 0;
}

.detail-progress-bar .progress-fill {
  height: 100%;
  background: var(--primary-color);
}

.progress-hint {
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-muted);
  font-style: italic;
}

.detail-footer {
  padding: 1rem 1.5rem 1.5rem;
  border-top: 1px solid var(--border-color);
}

.detail-footer .btn {
  width: 100%;
}

@media (max-width: 640px) {
  .page-title {
    font-size: 2rem;
  }
  
  .progress-stats {
    font-size: 2.5rem;
  }

  .achievements-grid {
    grid-template-columns: 1fr;
  }

  .category-tabs {
    justify-content: flex-start;
  }
}
</style>