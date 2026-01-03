import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件
import TodayView from '../views/TodayView.vue'
import StatsView from '../views/StatsView.vue'
import HabitDetailView from '../views/HabitDetailView.vue'
import AchievementsView from '../views/AchievementsView.vue'

const routes = [
  {
    path: '/',
    name: 'today',
    component: TodayView,
    meta: { title: '今日打卡' }
  },
  {
    path: '/stats',
    name: 'stats',
    component: StatsView,
    meta: { title: '统计分析' }
  },
  {
    path: '/habit/:id',
    name: 'habit-detail',
    component: HabitDetailView,
    meta: { title: '习惯详情' }
  },
  {
    path: '/achievements',
    name: 'achievements',
    component: AchievementsView,
    meta: { title: '成就系统' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫 - 更新页面标题
router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || '习惯打卡'} - Habit Tracker`
  next()
})

export default router