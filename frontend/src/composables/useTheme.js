import { ref, watch, onMounted, readonly } from 'vue'
import { preferencesAPI } from '../utils/api'
import { getToken } from '../utils/auth'

// Global state for theme
const isDark = ref(false)
const isSystemPreference = ref(false)

// Theme options
export const THEME_OPTIONS = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
}

/**
 * Theme management composable
 * Provides reactive theme state and management functions
 */
export function useTheme() {
  // Apply theme to DOM
  const applyTheme = (dark = isDark.value) => {
    const html = document.documentElement
    if (dark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }

  // Get system preference
  const getSystemPreference = () => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  // Save theme preference
  const saveThemePreference = async (theme) => {
    localStorage.setItem('theme', theme)

    // If user is logged in, save to backend
    if (getToken()) {
      try {
        await preferencesAPI.update({ theme })
      } catch (error) {
        console.error('Failed to save theme preference:', error)
      }
    }
  }

  // Load theme preference
  const loadThemePreference = async () => {
    let savedTheme = null

    // First try to get from user preferences if logged in
    if (getToken()) {
      try {
        const { data } = await preferencesAPI.get()
        if (data.success && data.data.theme) {
          savedTheme = data.data.theme
        }
      } catch (error) {
        console.error('Failed to fetch user preferences:', error)
      }
    }

    // Fall back to localStorage
    if (!savedTheme) {
      savedTheme = localStorage.getItem('theme')
    }

    return savedTheme || THEME_OPTIONS.SYSTEM
  }

  // Set theme
  const setTheme = async (theme) => {
    if (theme === THEME_OPTIONS.SYSTEM) {
      isSystemPreference.value = true
      isDark.value = getSystemPreference()
      localStorage.removeItem('theme')
      
      // Save system preference to backend
      if (getToken()) {
        try {
          await preferencesAPI.update({ theme: THEME_OPTIONS.SYSTEM })
        } catch (error) {
          console.error('Failed to save theme preference:', error)
        }
      }
    } else {
      isSystemPreference.value = false
      isDark.value = theme === THEME_OPTIONS.DARK
      await saveThemePreference(theme)
    }

    applyTheme()
  }

  // Toggle between light and dark (not system)
  const toggleTheme = async () => {
    const newTheme = isDark.value ? THEME_OPTIONS.LIGHT : THEME_OPTIONS.DARK
    await setTheme(newTheme)
  }

  // Get current theme string
  const getCurrentTheme = () => {
    if (isSystemPreference.value) {
      return THEME_OPTIONS.SYSTEM
    }
    return isDark.value ? THEME_OPTIONS.DARK : THEME_OPTIONS.LIGHT
  }

  // Initialize theme
  const initializeTheme = async () => {
    const savedTheme = await loadThemePreference()
    await setTheme(savedTheme)

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = (e) => {
      if (isSystemPreference.value) {
        isDark.value = e.matches
        applyTheme()
      }
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    // Return cleanup function
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }

  return {
    // State
    isDark: readonly(isDark),
    isSystemPreference: readonly(isSystemPreference),

    // Methods
    setTheme,
    toggleTheme,
    getCurrentTheme,
    initializeTheme,
    applyTheme,

    // Constants
    THEME_OPTIONS
  }
}

// Export reactive values for use in templates
export { isDark, isSystemPreference }
