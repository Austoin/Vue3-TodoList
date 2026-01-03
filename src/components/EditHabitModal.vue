<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useHabitsStore } from '../stores/habits'

const props = defineProps({
  habit: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close'])
const habitsStore = useHabitsStore()

const categories = [
  { id: 'health', name: '健康', icon: '❤️' },
  { id: 'learning', name: '学习', icon: '📚' },
  { id: 'fitness', name: '运动', icon: '💪' },
  { id: 'mindfulness', name: '正念', icon: '🧘' },
  { id: 'productivity', name: '效率', icon: '⚡' },
  { id: 'social', name: '社交', icon: '👥' },
  { id: 'creativity', name: '创意', icon: '🎨' },
  { id: 'finance', name: '财务', icon: '💰' },
  { id: 'other', name: '其他', icon: '📌' }
]

const icons = ['🌟', '💪', '📚', '🧘', '🏃', '💧', '🍎', '😴', '✍️', '🎯', '🌱', '☀️', '🎵', '💡', '🔥', '⭐']

const form = reactive({
  name: '',
  icon: '🌟',
  category: 'health',
  frequency: 'daily',
  reminder: false,
  reminderTime: '09:00'
})

const showIconPicker = ref(false)

onMounted(() => {
  form.name = props.habit.name
  form.icon = props.habit.icon
  form.category = props.habit.category
  form.frequency = props.habit.frequency
  form.reminder = props.habit.reminder || false
  form.reminderTime = props.habit.reminderTime || '09:00'
})

const selectIcon = (icon) => {
  form.icon = icon
  showIconPicker.value = false
}

const handleSubmit = () => {
  if (!form.name.trim()) return
  
  habitsStore.updateHabit(props.habit.id, {
    name: form.name.trim(),
    icon: form.icon,
    category: form.category,
    frequency: form.frequency,
    reminder: form.reminder,
    reminderTime: form.reminderTime
  })
  
  emit('close')
}

const handleBackdropClick = (e) => {
  if (e.target === e.currentTarget) {
    emit('close')
  }
}
</script>

<template>
  <div class="modal-backdrop" @click="handleBackdropClick">
    <div class="modal animate-slideUp">
      <!-- 模态框头部 -->
      <header class="modal-header">
        <div class="header-line"></div>
        <h2 class="modal-title">编辑习惯</h2>
        <p class="modal-subtitle">Edit Habit</p>
        <button class="close-btn" @click="emit('close')">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="15" y1="5" x2="5" y2="15"/>
            <line x1="5" y1="5" x2="15" y2="15"/>
          </svg>
        </button>
      </header>

      <!-- 表单内容 -->
      <form class="modal-body" @submit.prevent="handleSubmit">
        <!-- 图标选择 -->
        <div class="form-group">
          <label class="form-label">图标</label>
          <div class="icon-selector">
            <button 
              type="button"
              class="selected-icon"
              @click="showIconPicker = !showIconPicker"
            >
              {{ form.icon }}
            </button>
            <div v-if="showIconPicker" class="icon-picker">
              <button
                v-for="icon in icons"
                :key="icon"
                type="button"
                :class="['icon-option', { active: form.icon === icon }]"
                @click="selectIcon(icon)"
              >
                {{ icon }}
              </button>
            </div>
          </div>
        </div>

        <!-- 习惯名称 -->
        <div class="form-group">
          <label class="form-label">习惯名称</label>
          <input
            v-model="form.name"
            type="text"
            class="form-input"
            placeholder="例如：每日阅读30分钟"
            required
          />
        </div>

        <!-- 分类选择 -->
        <div class="form-group">
          <label class="form-label">分类</label>
          <div class="category-grid">
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              :class="['category-btn', { active: form.category === cat.id }]"
              @click="form.category = cat.id"
            >
              <span class="cat-icon">{{ cat.icon }}</span>
              <span class="cat-name">{{ cat.name }}</span>
            </button>
          </div>
        </div>

        <!-- 频率选择 -->
        <div class="form-group">
          <label class="form-label">频率</label>
          <div class="frequency-options">
            <button
              type="button"
              :class="['freq-btn', { active: form.frequency === 'daily' }]"
              @click="form.frequency = 'daily'"
            >
              每日
            </button>
            <button
              type="button"
              :class="['freq-btn', { active: form.frequency === 'weekly' }]"
              @click="form.frequency = 'weekly'"
            >
              每周
            </button>
          </div>
        </div>

        <!-- 提醒设置 -->
        <div class="form-group">
          <div class="reminder-toggle">
            <label class="form-label">提醒</label>
            <button
              type="button"
              :class="['toggle-btn', { active: form.reminder }]"
              @click="form.reminder = !form.reminder"
            >
              <span class="toggle-track">
                <span class="toggle-thumb"></span>
              </span>
            </button>
          </div>
          <input
            v-if="form.reminder"
            v-model="form.reminderTime"
            type="time"
            class="form-input time-input"
          />
        </div>
      </form>

      <!-- 模态框底部 -->
      <footer class="modal-footer">
        <button type="button" class="btn btn-secondary" @click="emit('close')">
          取消
        </button>
        <button 
          type="submit" 
          class="btn btn-primary"
          :disabled="!form.name.trim()"
          @click="handleSubmit"
        >
          保存更改
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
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

.modal {
  background: var(--bg-card);
  border: 2px solid var(--border-dark);
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
}

.animate-slideUp {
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

/* 头部 */
.modal-header {
  position: relative;
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
}

.header-line {
  width: 60px;
  height: 3px;
  background: var(--primary-color);
  margin: 0 auto 1rem;
}

.modal-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.modal-subtitle {
  font-family: var(--font-serif);
  font-size: 0.875rem;
  font-style: italic;
  color: var(--text-tertiary);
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
  transition: color var(--transition-fast);
}

.close-btn:hover {
  color: var(--text-primary);
}

/* 表单 */
.modal-body {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  transition: border-color var(--transition-fast);
}

.form-input:focus {
  outline: none;
  border-color: var(--border-dark);
}

.form-input::placeholder {
  color: var(--text-muted);
}

/* 图标选择器 */
.icon-selector {
  position: relative;
}

.selected-icon {
  width: 56px;
  height: 56px;
  font-size: 1.75rem;
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.selected-icon:hover {
  border-color: var(--border-dark);
}

.icon-picker {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 0.25rem;
  z-index: 10;
  box-shadow: var(--shadow-lg);
}

.icon-option {
  width: 36px;
  height: 36px;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid transparent;
  transition: all var(--transition-fast);
}

.icon-option:hover {
  background: var(--bg-secondary);
}

.icon-option.active {
  background: var(--bg-tertiary);
  border-color: var(--border-dark);
}

/* 分类网格 */
.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.category-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 0.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.category-btn:hover {
  border-color: var(--border-dark);
}

.category-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-inverse);
}

.cat-icon {
  font-size: 1.25rem;
}

.cat-name {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* 频率选项 */
.frequency-options {
  display: flex;
  gap: 0.5rem;
}

.freq-btn {
  flex: 1;
  padding: 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.freq-btn:hover {
  border-color: var(--border-dark);
  color: var(--text-primary);
}

.freq-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-inverse);
}

/* 提醒开关 */
.reminder-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.toggle-btn {
  width: 44px;
  height: 24px;
  padding: 2px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
}

.toggle-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
}

.toggle-track {
  display: block;
  width: 100%;
  height: 100%;
  position: relative;
}

.toggle-thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 18px;
  height: 18px;
  background: var(--bg-card);
  border-radius: 50%;
  transition: transform var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.toggle-btn.active .toggle-thumb {
  transform: translateX(20px);
}

.time-input {
  width: auto;
}

/* 底部 */
.modal-footer {
  display: flex;
  gap: 0.75rem;
  padding: 1rem 1.5rem 1.5rem;
  border-top: 1px solid var(--border-color);
}

.modal-footer .btn {
  flex: 1;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .icon-picker {
    grid-template-columns: repeat(6, 1fr);
  }
}
</style>