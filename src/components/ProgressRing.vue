<script setup>
import { computed } from 'vue'

const props = defineProps({
  percentage: {
    type: Number,
    default: 0
  },
  size: {
    type: Number,
    default: 60
  },
  strokeWidth: {
    type: Number,
    default: 4
  },
  showLabel: {
    type: Boolean,
    default: true
  }
})

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const strokeDashoffset = computed(() => {
  return circumference.value - (props.percentage / 100) * circumference.value
})
</script>

<template>
  <div class="progress-ring" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" class="ring-svg">
      <!-- 背景圆环 -->
      <circle
        class="ring-bg"
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
      />
      <!-- 进度圆环 -->
      <circle
        class="ring-progress"
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="strokeDashoffset"
        stroke-linecap="square"
      />
    </svg>
    <div v-if="showLabel" class="ring-label">
      <span class="percentage">{{ Math.round(percentage) }}</span>
      <span class="percent-sign">%</span>
    </div>
  </div>
</template>

<style scoped>
.progress-ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ring-svg {
  transform: rotate(-90deg);
}

.ring-bg {
  stroke: var(--bg-tertiary);
}

.ring-progress {
  stroke: var(--primary-color);
  transition: stroke-dashoffset 0.5s ease;
}

.ring-label {
  position: absolute;
  display: flex;
  align-items: baseline;
  justify-content: center;
}

.percentage {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.percent-sign {
  font-size: 0.625rem;
  color: var(--text-muted);
  margin-left: 1px;
}
</style>