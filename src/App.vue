<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div id="app" class="app">
    <!-- 报纸风格顶部装饰线 -->
    <div class="top-border"></div>
    
    <main class="app-container">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <NavBar />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background-color: var(--bg-primary);
  position: relative;
}

/* 报纸风格顶部装饰线 */
.top-border {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--primary-color);
  z-index: 1000;
}

.app-container {
  padding-top: 1rem;
}

/* 页面过渡动画 */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>