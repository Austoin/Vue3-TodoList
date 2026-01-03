import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 习惯图标列表
export const habitIcons = [
  '📚', '💪', '🏃', '🧘', '💧', '🍎', '😴', '📝', 
  '🎯', '🎨', '🎵', '💻', '📖', '🌱', '☀️', '🧠',
  '💊', '🚶', '🚴', '🏋️', '🧹', '💰', '📱', '🎮'
]

// 重复周期选项
export const repeatOptions = [
  { value: 'daily', label: '每天' },
  { value: 'weekdays', label: '工作日' },
  { value: 'weekends', label: '周末' },
  { value: 'custom', label: '自定义' }
]

// 生成唯一ID
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2)

// 格式化日期为 YYYY-MM-DD
const formatDate = (date) => {
  const d = new Date(date)
  return d.toISOString().split('T')[0]
}

// 获取今天的日期字符串
const getToday = () => formatDate(new Date())

// 初始化示例数据
const getInitialHabits = () => {
  const today = getToday()
  const yesterday = formatDate(new Date(Date.now() - 86400000))
  const twoDaysAgo = formatDate(new Date(Date.now() - 86400000 * 2))
  const threeDaysAgo = formatDate(new Date(Date.now() - 86400000 * 3))
  const fourDaysAgo = formatDate(new Date(Date.now() - 86400000 * 4))
  const fiveDaysAgo = formatDate(new Date(Date.now() - 86400000 * 5))
  const sixDaysAgo = formatDate(new Date(Date.now() - 86400000 * 6))
  const sevenDaysAgo = formatDate(new Date(Date.now() - 86400000 * 7))
  
  return [
    {
      id: generateId(),
      name: '早起',
      icon: '☀️',
      description: '每天早上6:30起床',
      repeat: 'daily',
      customDays: [],
      reminderTime: '06:30',
      createdAt: sevenDaysAgo,
      archived: false,
      records: {
        [sevenDaysAgo]: { completed: true, note: '第一天早起！' },
        [sixDaysAgo]: { completed: true, note: '' },
        [fiveDaysAgo]: { completed: true, note: '' },
        [fourDaysAgo]: { completed: true, note: '' },
        [threeDaysAgo]: { completed: true, note: '感觉很棒！' },
        [twoDaysAgo]: { completed: true, note: '' },
        [yesterday]: { completed: true, note: '' },
        [today]: { completed: true, note: '连续7天早起！' }
      }
    },
    {
      id: generateId(),
      name: '阅读30分钟',
      icon: '📚',
      description: '每天阅读至少30分钟',
      repeat: 'daily',
      customDays: [],
      reminderTime: '21:00',
      createdAt: sixDaysAgo,
      archived: false,
      records: {
        [sixDaysAgo]: { completed: true, note: '开始读《原子习惯》' },
        [fiveDaysAgo]: { completed: true, note: '' },
        [fourDaysAgo]: { completed: false, note: '' },
        [threeDaysAgo]: { completed: true, note: '读完了一章' },
        [twoDaysAgo]: { completed: true, note: '' },
        [yesterday]: { completed: true, note: '' },
        [today]: { completed: false, note: '' }
      }
    },
    {
      id: generateId(),
      name: '健身锻炼',
      icon: '💪',
      description: '进行30分钟以上的运动',
      repeat: 'weekdays',
      customDays: [],
      reminderTime: '18:00',
      createdAt: sevenDaysAgo,
      archived: false,
      records: {
        [sevenDaysAgo]: { completed: true, note: '跑步3公里' },
        [sixDaysAgo]: { completed: true, note: '' },
        [fiveDaysAgo]: { completed: true, note: '' },
        [fourDaysAgo]: { completed: true, note: '跑步5公里' },
        [threeDaysAgo]: { completed: true, note: '' },
        [twoDaysAgo]: { completed: true, note: '' },
        [yesterday]: { completed: true, note: '做了力量训练' },
        [today]: { completed: true, note: '今天做了HIIT' }
      }
    },
    {
      id: generateId(),
      name: '喝8杯水',
      icon: '💧',
      description: '保持充足的水分摄入',
      repeat: 'daily',
      customDays: [],
      reminderTime: '',
      createdAt: fiveDaysAgo,
      archived: false,
      records: {
        [fiveDaysAgo]: { completed: true, note: '' },
        [fourDaysAgo]: { completed: true, note: '' },
        [threeDaysAgo]: { completed: true, note: '' },
        [twoDaysAgo]: { completed: false, note: '' },
        [yesterday]: { completed: true, note: '' },
        [today]: { completed: true, note: '' }
      }
    },
    {
      id: generateId(),
      name: '冥想',
      icon: '🧘',
      description: '每天冥想10分钟',
      repeat: 'daily',
      customDays: [],
      reminderTime: '07:00',
      createdAt: threeDaysAgo,
      archived: false,
      records: {
        [threeDaysAgo]: { completed: true, note: '第一次冥想体验' },
        [twoDaysAgo]: { completed: true, note: '' },
        [yesterday]: { completed: true, note: '' },
        [today]: { completed: false, note: '' }
      }
    }
  ]
}

export const useHabitsStore = defineStore('habits', () => {
  // 状态
  const habits = ref(JSON.parse(localStorage.getItem('habits')) || getInitialHabits())
  const selectedDate = ref(getToday())
  
  // 保存到本地存储
  const saveToStorage = () => {
    localStorage.setItem('habits', JSON.stringify(habits.value))
  }
  
  // 计算属性 - 获取活跃的习惯（未归档）
  const activeHabits = computed(() => {
    return habits.value.filter(h => !h.archived)
  })
  
  // 计算属性 - 获取归档的习惯
  const archivedHabits = computed(() => {
    return habits.value.filter(h => h.archived)
  })
  
  // 计算属性 - 获取指定日期应该显示的习惯
  const getHabitsForDate = computed(() => {
    return (date) => {
      const d = new Date(date)
      const dayOfWeek = d.getDay() // 0-6, 0是周日
      
      return activeHabits.value.filter(habit => {
        // 检查习惯创建日期是否在查询日期之前或当天
        if (new Date(habit.createdAt) > d) return false
        
        switch (habit.repeat) {
          case 'daily':
            return true
          case 'weekdays':
            return dayOfWeek >= 1 && dayOfWeek <= 5
          case 'weekends':
            return dayOfWeek === 0 || dayOfWeek === 6
          case 'custom':
            return habit.customDays.includes(dayOfWeek)
          default:
            return true
        }
      })
    }
  })
  
  // 计算属性 - 今日习惯
  const todayHabits = computed(() => {
    return getHabitsForDate.value(selectedDate.value)
  })
  
  // 计算属性 - 今日完成数
  const todayCompletedCount = computed(() => {
    return todayHabits.value.filter(h => {
      const record = h.records[selectedDate.value]
      return record && record.completed
    }).length
  })
  
  // 计算属性 - 今日完成率
  const todayCompletionRate = computed(() => {
    if (todayHabits.value.length === 0) return 0
    return Math.round((todayCompletedCount.value / todayHabits.value.length) * 100)
  })
  
  // 方法 - 添加习惯
  const addHabit = (habitData) => {
    const newHabit = {
      id: generateId(),
      name: habitData.name,
      icon: habitData.icon || '🎯',
      description: habitData.description || '',
      repeat: habitData.repeat || 'daily',
      customDays: habitData.customDays || [],
      reminderTime: habitData.reminderTime || '',
      createdAt: getToday(),
      archived: false,
      records: {}
    }
    habits.value.push(newHabit)
    saveToStorage()
    return newHabit
  }
  
  // 方法 - 更新习惯
  const updateHabit = (id, updates) => {
    const index = habits.value.findIndex(h => h.id === id)
    if (index !== -1) {
      habits.value[index] = { ...habits.value[index], ...updates }
      saveToStorage()
    }
  }
  
  // 方法 - 删除习惯
  const deleteHabit = (id) => {
    const index = habits.value.findIndex(h => h.id === id)
    if (index !== -1) {
      habits.value.splice(index, 1)
      saveToStorage()
    }
  }
  
  // 方法 - 归档习惯
  const archiveHabit = (id) => {
    updateHabit(id, { archived: true })
  }
  
  // 方法 - 恢复习惯
  const restoreHabit = (id) => {
    updateHabit(id, { archived: false })
  }
  
  // 方法 - 切换打卡状态
  const toggleHabitCompletion = (habitId, date = selectedDate.value) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (habit) {
      if (!habit.records[date]) {
        habit.records[date] = { completed: false, note: '' }
      }
      habit.records[date].completed = !habit.records[date].completed
      saveToStorage()
    }
  }
  
  // 方法 - 更新打卡笔记
  const updateHabitNote = (habitId, date, note) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (habit) {
      if (!habit.records[date]) {
        habit.records[date] = { completed: false, note: '' }
      }
      habit.records[date].note = note
      saveToStorage()
    }
  }
  
  // 方法 - 获取习惯详情
  const getHabitById = (id) => {
    return habits.value.find(h => h.id === id)
  }
  
  // 方法 - 计算连续打卡天数
  const getStreakDays = (habitId) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return 0
    
    let streak = 0
    let currentDate = new Date()
    
    // 从今天开始往前数
    while (true) {
      const dateStr = formatDate(currentDate)
      const record = habit.records[dateStr]
      
      // 检查这一天是否应该打卡
      const habitsForDay = getHabitsForDate.value(dateStr)
      const shouldCheck = habitsForDay.some(h => h.id === habitId)
      
      if (shouldCheck) {
        if (record && record.completed) {
          streak++
        } else if (dateStr !== getToday()) {
          // 如果不是今天且没完成，断了
          break
        }
      }
      
      currentDate.setDate(currentDate.getDate() - 1)
      
      // 最多检查365天
      if (streak > 365) break
      
      // 如果已经到了习惯创建日期之前，停止
      if (currentDate < new Date(habit.createdAt)) break
    }
    
    return streak
  }
  
  // 方法 - 计算最长连续打卡天数
  const getLongestStreak = (habitId) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return 0
    
    const dates = Object.keys(habit.records).sort()
    if (dates.length === 0) return 0
    
    let maxStreak = 0
    let currentStreak = 0
    
    for (let i = 0; i < dates.length; i++) {
      if (habit.records[dates[i]].completed) {
        currentStreak++
        maxStreak = Math.max(maxStreak, currentStreak)
      } else {
        currentStreak = 0
      }
    }
    
    return maxStreak
  }
  
  // 方法 - 计算总完成次数
  const getTotalCompletions = (habitId) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return 0
    
    return Object.values(habit.records).filter(r => r.completed).length
  }
  
  // 方法 - 计算完成率
  const getCompletionRate = (habitId, days = 30) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return 0
    
    let totalDays = 0
    let completedDays = 0
    let currentDate = new Date()
    
    for (let i = 0; i < days; i++) {
      const dateStr = formatDate(currentDate)
      
      // 检查这一天是否应该打卡
      const habitsForDay = getHabitsForDate.value(dateStr)
      const shouldCheck = habitsForDay.some(h => h.id === habitId)
      
      if (shouldCheck && new Date(dateStr) >= new Date(habit.createdAt)) {
        totalDays++
        const record = habit.records[dateStr]
        if (record && record.completed) {
          completedDays++
        }
      }
      
      currentDate.setDate(currentDate.getDate() - 1)
    }
    
    return totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0
  }
  
  // 方法 - 获取日历数据
  const getCalendarData = (habitId, year, month) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return []
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const data = []
    
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      const dateStr = formatDate(d)
      const record = habit.records[dateStr]
      data.push({
        date: dateStr,
        day: d.getDate(),
        completed: record ? record.completed : false,
        note: record ? record.note : '',
        isToday: dateStr === getToday()
      })
    }
    
    return data
  }
  
  // 方法 - 设置选中日期
  const setSelectedDate = (date) => {
    selectedDate.value = formatDate(date)
  }
  
  // 方法 - 获取统计数据
  const getStatsData = (days = 30) => {
    const stats = {
      totalHabits: activeHabits.value.length,
      overallCompletionRate: 0,
      bestHabit: null,
      worstHabit: null,
      dailyData: [],
      habitRanking: []
    }
    
    // 计算每个习惯的完成率
    const habitStats = activeHabits.value.map(habit => ({
      habit,
      rate: getCompletionRate(habit.id, days),
      streak: getStreakDays(habit.id)
    }))
    
    // 排序获取最佳和最差习惯
    habitStats.sort((a, b) => b.rate - a.rate)
    stats.habitRanking = habitStats
    
    if (habitStats.length > 0) {
      stats.bestHabit = habitStats[0]
      stats.worstHabit = habitStats[habitStats.length - 1]
    }
    
    // 计算每日数据
    let totalRate = 0
    let validDays = 0
    
    for (let i = 0; i < days; i++) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = formatDate(date)
      
      const habitsForDay = getHabitsForDate.value(dateStr)
      const completed = habitsForDay.filter(h => {
        const record = h.records[dateStr]
        return record && record.completed
      }).length
      
      const rate = habitsForDay.length > 0 
        ? Math.round((completed / habitsForDay.length) * 100) 
        : 0
      
      if (habitsForDay.length > 0) {
        totalRate += rate
        validDays++
      }
      
      stats.dailyData.unshift({
        date: dateStr,
        total: habitsForDay.length,
        completed,
        rate
      })
    }
    
    stats.overallCompletionRate = validDays > 0 
      ? Math.round(totalRate / validDays) 
      : 0
    
    return stats
  }
  
  // 方法 - 检查习惯在指定日期是否完成
  const isHabitCompletedOnDate = (habitId, date) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return false
    const record = habit.records[date]
    return record ? record.completed : false
  }
  
  // 方法 - 获取习惯连续天数（别名）
  const getHabitStreak = (habitId) => {
    return getStreakDays(habitId)
  }
  
  // 方法 - 获取最佳连续天数（别名）
  const getBestStreak = (habitId) => {
    return getLongestStreak(habitId)
  }
  
  // 方法 - 获取习惯本周进度
  const getWeekProgress = (habitId) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (!habit) return []
    
    const today = new Date()
    const dayOfWeek = today.getDay() // 0-6, 0是周日
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - dayOfWeek) // 本周日
    
    const progress = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart)
      date.setDate(weekStart.getDate() + i)
      const dateStr = formatDate(date)
      const record = habit.records[dateStr]
      
      progress.push({
        date: dateStr,
        completed: record ? record.completed : false,
        isToday: dateStr === getToday()
      })
    }
    
    return progress
  }
  
  return {
    // 状态
    habits,
    selectedDate,
    
    // 计算属性
    activeHabits,
    archivedHabits,
    todayHabits,
    todayCompletedCount,
    todayCompletionRate,
    getHabitsForDate,
    
    // 方法
    addHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    restoreHabit,
    toggleHabitCompletion,
    updateHabitNote,
    getHabitById,
    getStreakDays,
    getLongestStreak,
    getTotalCompletions,
    getCompletionRate,
    getCalendarData,
    setSelectedDate,
    getStatsData,
    isHabitCompletedOnDate,
    getHabitStreak,
    getBestStreak,
    getWeekProgress
  }
})