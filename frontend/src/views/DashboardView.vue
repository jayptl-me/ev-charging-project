<template>
  <div class="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 dark:from-secondary-900 dark:to-secondary-800">
    <!-- Modern Navigation -->
    <nav class="bg-white/80 dark:bg-secondary-800/80 backdrop-blur-md shadow-lg border-b border-secondary-200 dark:border-secondary-700">
     
    </nav>

    <main class="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Hero Section -->
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-400 dark:to-primary-500 bg-clip-text text-transparent mb-4">
            Welcome to Your Dashboard
          </h1>
          <p class="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Manage your electric vehicle charging stations with powerful analytics and real-time monitoring
          </p>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition duration-300">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-5">
                <div class="text-3xl font-bold text-secondary-900 dark:text-white">{{ stats.totalStations }}</div>
                <div class="text-sm font-medium text-secondary-500 dark:text-secondary-400">Total Stations</div>
              </div>
            </div>
          </div>

          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition duration-300">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center">
                  <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-5">
                <div class="text-3xl font-bold text-secondary-900 dark:text-white">{{ stats.activeStations }}</div>
                <div class="text-sm font-medium text-secondary-500 dark:text-secondary-400">Active Stations</div>
              </div>
            </div>
          </div>

          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition duration-300">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-gradient-to-r from-error-500 to-error-600 rounded-xl flex items-center justify-center">
                  <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-5">
                <div class="text-3xl font-bold text-secondary-900 dark:text-white">{{ stats.inactiveStations }}</div>
                <div class="text-sm font-medium text-secondary-500 dark:text-secondary-400">Inactive Stations</div>
              </div>
            </div>
          </div>

          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition duration-300">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-gradient-to-r from-warning-500 to-warning-600 rounded-xl flex items-center justify-center">
                  <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-5">
                <div class="text-3xl font-bold text-secondary-900 dark:text-white">{{ stats.maintenanceStations }}</div>
                <div class="text-sm font-medium text-secondary-500 dark:text-secondary-400">Maintenance</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-secondary-200 dark:border-secondary-700">
            <div class="text-center">
              <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-secondary-900 dark:text-white mb-2">Manage Stations</h3>
              <p class="text-secondary-600 dark:text-secondary-300 mb-6">View, add, edit, and delete charging stations with advanced filtering options</p>
              <router-link
                to="/stations"
                class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 transition duration-200 transform hover:scale-105 shadow-lg"
              >
                Go to Stations
                <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </router-link>
            </div>
          </div>

          <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-secondary-200 dark:border-secondary-700">
            <div class="text-center">
              <div class="w-16 h-16 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-secondary-900 dark:text-white mb-2">Interactive Map</h3>
              <p class="text-secondary-600 dark:text-secondary-300 mb-6">Visualize all charging stations on an interactive map with real-time status</p>
              <router-link
                to="/map"
                class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-success-600 to-success-700 hover:from-success-700 hover:to-success-800 transition duration-200 transform hover:scale-105 shadow-lg"
              >
                View Map
                <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white/70 dark:bg-secondary-800/70 backdrop-blur-sm rounded-2xl shadow-lg border border-secondary-200 dark:border-secondary-700">
          <div class="px-6 py-4 border-b border-secondary-200 dark:border-secondary-700">
            <h3 class="text-lg font-semibold text-secondary-900 dark:text-white">System Overview</h3>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="text-center">
                <div class="text-2xl font-bold text-primary-600 dark:text-primary-400">{{ ((stats.activeStations / stats.totalStations) * 100).toFixed(1) }}%</div>
                <div class="text-sm text-secondary-500 dark:text-secondary-400">Uptime Rate</div>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-success-600 dark:text-success-400">{{ stats.totalStations > 0 ? Math.round(stats.activeStations / stats.totalStations * 100) : 0 }}%</div>
                <div class="text-sm text-secondary-500 dark:text-secondary-400">Operational</div>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-primary-600 dark:text-primary-400">24/7</div>
                <div class="text-sm text-secondary-500 dark:text-secondary-400">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { stationsAPI } from '../utils/api'
import { removeToken } from '../utils/auth'

const router = useRouter()

const stats = ref({
  totalStations: 0,
  activeStations: 0,
  inactiveStations: 0,
  maintenanceStations: 0
})

const handleLogout = () => {
  removeToken()
  router.push('/login')
}

const loadStats = async () => {
  try {
    const response = await stationsAPI.getAll()
    // Handle the response structure properly - the API returns stations array in response.data.stations
    const stations = response.data.stations || []
    stats.value.totalStations = stations.length
    stats.value.activeStations = stations.filter(s => s.status === 'Active').length
    stats.value.inactiveStations = stations.filter(s => s.status === 'Inactive').length
    stats.value.maintenanceStations = stations.filter(s => s.status === 'Maintenance').length
  } catch (error) {
    console.error('Failed to load stats:', error)
  }
}

onMounted(() => {
  loadStats()
})
</script>
