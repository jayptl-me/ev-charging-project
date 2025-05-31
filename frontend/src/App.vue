<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppNavigation from './components/AppNavigation.vue'
import { useTheme } from './composables/useTheme'

const route = useRoute()

// Hide navigation on login/register pages
const showNavigation = computed(() => {
  return !['Login', 'Register'].includes(route.name)
})

// Initialize theme using centralized composable
const { initializeTheme } = useTheme()

onMounted(() => {
  initializeTheme()
})
</script>

<template>
  <div id="app" class="min-h-screen bg-background transition-colors duration-300">
    <AppNavigation v-if="showNavigation" />
    <main class="flex-1">
      <router-view />
    </main>
  </div>
</template>

<style>
/* Global app styles */
#app {
  color: var(--color-text);
  background-color: var(--color-background);
}
</style>
