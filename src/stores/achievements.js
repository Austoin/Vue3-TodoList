import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useHabitsStore } from './habits'

// 成就定义
const achievementDefinitions = [
  // 连续打卡里程碑
  {
    id: 'streak_7',
    name: '初露锋芒',
    description: '任意习惯连续打卡7天',
    icon: '🌟',
    category: 'streak',
    requirement: 7,
    type: 'streak'
  },
  {
    id: 'streak_14',
    name: '坚持不懈',
    description: '任意习惯连续打卡14天',
    icon: '⭐',
    category: 'streak',
    requirement: 14,
    type: 'streak'
  },
  {
    id: 'streak_30',
    name: '习惯养成',
    description: '任意习惯连续打卡30天',
    icon: '🏆',
    category: 'streak',
    requirement: 30,
    type: 'streak'
  },
  {
    id: 'streak_60',
    name: '意志坚定',
    description: '任意习惯连续打卡60天',
    icon: '💎',
    category: 'streak',
    requirement: 60,
    type: 'streak'
  },
  {
    id: 'streak_100',
    name: '百日传奇',
    description: '任意习惯连续打卡100天',
    icon: '👑',
    category: 'streak',
    requirement: 100,
    type: 'streak'
  },
  {
    id: 'streak_365',
    name: '年度之星',
    description: '任意习惯连续打卡365天',
    icon: '🎖️',
    category: 'streak',
    requirement: 365,
    type: 'streak'
  },
  
  // 完美周/月
  {
    id: 'perfect_week',
    name: '完美一周',
    description: '一周内所有习惯全部完成',
    icon: '📅',
    category: 'perfect',
    requirement: 7,
    type: 'perfect_days'
  },
  {
    id: 'perfect_month',
    name: '完美月份',
    description: '一个月内所有习惯全部完成',
    icon: '🗓️',
    category: 'perfect',
    requirement: 30,
    type: 'perfect_days'
  },
  
  // 习惯数量
  {
    id: 'habits_3',
    name: '三足鼎立',
    description: '同时坚持3个习惯',
    icon: '🎯',
    category: 'habits',
    requirement: 3,
    type: 'habit_count'
  },
  {
    id: 'habits_5',
    name: '五福临门',
    description: '同时坚持5个习惯',
    icon: '🎪',
    category: 'habits',
    requirement: 5,
    type: 'habit_count'
  },
  {
    id: 'habits_10',
    name: '十全十美',
    description: '同时坚持10个习惯',
    icon: '🎭',
    category: 'habits',
    requirement: 10,
    type: 'habit_count'
  },
  
  // 总完成次数
  {
    id: 'total_50',
    name: '初学者',
    description: '累计完成50次打卡',
    icon: '🌱',
    category: 'total',
    requirement: 50,
    type: 'total_completions'
  },
  {
    id: 'total_100',
    name: '进阶者',
    description: '累计完成100次打卡',
    icon: '🌿',
    category: 'total',
    requirement: 100,
    type: 'total_completions'
  },
  {
    id: 'total_500',
    name: '专家',
    description: '累计完成500次打卡',
    icon: '🌳',
    category: 'total',
    requirement: 500,
    type: 'total_completions'
  },
  {
    id: 'total_1000',
    name: '大师',
    description: '累计完成1000次打卡',
    icon: '🏔️',
    category: 'total',
    requirement: 1000,
    type: 'total_completions'
  },
  
  // 特殊成就
  {
    id: 'early_bird',
    name: '早起鸟儿',
    description: '连续7天在早上8点前完成第一个打卡',
    icon: '🐦',
    category: 'special',
    requirement: 7,
    type: 'special'
  },
  {
    id: 'night_owl',
    name: '夜猫子',
    description: '连续7天在晚上10点后完成最后一个打卡',
    icon: '🦉',
    category: 'special',
    requirement: 7,
    type: 'special'
  },
  {
    id: 'comeback',
    name: '王者归来',
    description: '中断后重新开始并连续打卡7天',
    icon: '🔥',
    category: 'special',
    requirement: 7,
    type: 'special'
  }
]

// 成就分类
export const achievementCategories = [
  { id: 'all', name: '全部', icon: '🏅' },
  { id: 'streak', name: '连续打卡', icon: '🔥' },
  { id: 'perfect', name: '完美记录', icon: '✨' },
  { id: 'habits', name: '习惯数量', icon: '📊' },
  { id: 'total', name: '累计打卡', icon: '📈' },
  { id: 'special', name: '特殊成就', icon: '🎁' }
]

export const useAchievementsStore = defineStore('achievements', () => {
  const habitsStore = useHabitsStore()
  
  // 已解锁的成就 { achievementId: { unlockedAt: Date, habitId?: string } }
  const unlockedAchievements = ref(
    JSON.parse(localStorage.getItem('achievements')) || {}
  )
  
  // 保存到本地存储
  const saveToStorage = () => {
    localStorage.setItem('achievements', JSON.stringify(unlockedAchievements.value))
  }
  
  // 获取所有成就定义
  const allAchievements = computed(() => achievementDefinitions)
  
  // 获取已解锁的成就列表
  const unlockedList = computed(() => {
    return achievementDefinitions.filter(a => unlockedAchievements.value[a.id])
  })
  
  // 获取未解锁的成就列表
  const lockedList = computed(() => {
    return achievementDefinitions.filter(a => !unlockedAchievements.value[a.id])
  })
  
  // 获取成就解锁进度
  const getAchievementProgress = (achievement) => {
    const habits = habitsStore.activeHabits
    
    switch (achievement.type) {
      case 'streak': {
        // 找到最长连续打卡天数
        let maxStreak = 0
        habits.forEach(habit => {
          const streak = habitsStore.getStreakDays(habit.id)
          maxStreak = Math.max(maxStreak, streak)
        })
        return {
          current: maxStreak,
          required: achievement.requirement,
          percentage: Math.min(100, Math.round((maxStreak / achievement.requirement) * 100))
        }
      }
      
      case 'perfect_days': {
        // 计算连续完美天数
        let perfectDays = 0
        const today = new Date()
        
        for (let i = 0; i < achievement.requirement; i++) {
          const date = new Date(today)
          date.setDate(date.getDate() - i)
          const dateStr = date.toISOString().split('T')[0]
          
          const habitsForDay = habitsStore.getHabitsForDate(dateStr)
          if (habitsForDay.length === 0) continue
          
          const allCompleted = habitsForDay.every(h => {
            const record = h.records[dateStr]
            return record && record.completed
          })
          
          if (allCompleted) {
            perfectDays++
          } else {
            break
          }
        }
        
        return {
          current: perfectDays,
          required: achievement.requirement,
          percentage: Math.min(100, Math.round((perfectDays / achievement.requirement) * 100))
        }
      }
      
      case 'habit_count': {
        const count = habits.length
        return {
          current: count,
          required: achievement.requirement,
          percentage: Math.min(100, Math.round((count / achievement.requirement) * 100))
        }
      }
      
      case 'total_completions': {
        let total = 0
        habits.forEach(habit => {
          total += habitsStore.getTotalCompletions(habit.id)
        })
        return {
          current: total,
          required: achievement.requirement,
          percentage: Math.min(100, Math.round((total / achievement.requirement) * 100))
        }
      }
      
      default:
        return {
          current: 0,
          required: achievement.requirement,
          percentage: 0
        }
    }
  }
  
  // 检查并解锁成就
  const checkAndUnlockAchievements = () => {
    const newlyUnlocked = []
    
    achievementDefinitions.forEach(achievement => {
      if (unlockedAchievements.value[achievement.id]) return
      
      const progress = getAchievementProgress(achievement)
      
      if (progress.current >= progress.required) {
        unlockedAchievements.value[achievement.id] = {
          unlockedAt: new Date().toISOString()
        }
        newlyUnlocked.push(achievement)
      }
    })
    
    if (newlyUnlocked.length > 0) {
      saveToStorage()
    }
    
    return newlyUnlocked
  }
  
  // 获取成就详情
  const getAchievementById = (id) => {
    const achievement = achievementDefinitions.find(a => a.id === id)
    if (!achievement) return null
    
    return {
      ...achievement,
      unlocked: !!unlockedAchievements.value[id],
      unlockedAt: unlockedAchievements.value[id]?.unlockedAt,
      progress: getAchievementProgress(achievement)
    }
  }
  
  // 按分类获取成就
  const getAchievementsByCategory = (category) => {
    if (category === 'all') {
      return achievementDefinitions.map(a => getAchievementById(a.id))
    }
    return achievementDefinitions
      .filter(a => a.category === category)
      .map(a => getAchievementById(a.id))
  }
  
  // 获取统计数据
  const stats = computed(() => {
    const total = achievementDefinitions.length
    const unlocked = Object.keys(unlockedAchievements.value).length
    
    return {
      total,
      unlocked,
      locked: total - unlocked,
      percentage: Math.round((unlocked / total) * 100)
    }
  })
  
  return {
    unlockedAchievements,
    allAchievements,
    unlockedList,
    lockedList,
    stats,
    getAchievementProgress,
    checkAndUnlockAchievements,
    getAchievementById,
    getAchievementsByCategory
  }
})