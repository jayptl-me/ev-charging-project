<template>
  <div class="min-h-screen bg-secondary-50 dark:bg-secondary-900">
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Header Section -->
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-secondary-900 dark:text-white">Charging Stations</h1>
            <p class="mt-2 text-secondary-600 dark:text-secondary-300">Manage and monitor your charging infrastructure</p>
          </div>
          <div class="mt-4 sm:mt-0">
            <button
              @click="showAddModal = true"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Add Station
            </button>
          </div>
        </div>

        <!-- Filters Card -->
        <div class="bg-white dark:bg-secondary-800 rounded-xl shadow-sm border border-secondary-200 dark:border-secondary-700 p-6 mb-6">
          <div class="flex items-center mb-4">
            <svg class="w-5 h-5 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z"></path>
            </svg>
            <h3 class="text-lg font-medium text-secondary-900 dark:text-white">Filters & Search</h3>
            <button
              v-if="hasActiveFilters"
              @click="clearFilters"
              class="ml-auto text-sm text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 underline"
            >
              Clear All
            </button>
          </div>
          
          <!-- Search Bar -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Search Stations</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input
                v-model="filters.search"
                @input="debouncedSearch"
                type="text"
                class="w-full pl-10 pr-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
                placeholder="Search by name, address, or description..."
              />
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Status</label>
              <select
                v-model="filters.status"
                @change="loadStations"
                class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Connector Type</label>
              <select
                v-model="filters.connectorType"
                @change="loadStations"
                class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
              >
                <option value="">All Types</option>
                <option value="Type 1">Type 1</option>
                <option value="Type 2">Type 2</option>
                <option value="CCS">CCS</option>
                <option value="CHAdeMO">CHAdeMO</option>
                <option value="Tesla Supercharger">Tesla Supercharger</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Min Power (kW)</label>
              <input
                v-model="filters.minPower"
                @input="loadStations"
                type="number"
                class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
                placeholder="Min power"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Max Power (kW)</label>
              <input
                v-model="filters.maxPower"
                @input="loadStations"
                type="number"
                class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
                placeholder="Max power"
              />
            </div>
          </div>
        </div>

        <!-- Stations Grid -->
        <div v-if="!loading && stations.length > 0" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div
            v-for="station in stations"
            :key="station._id"
            class="bg-white dark:bg-secondary-800 rounded-xl shadow-sm border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:shadow-md transition-shadow duration-200"
          >
            <div class="p-6">
              <!-- Header -->
              <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-secondary-900 dark:text-white mb-1">{{ station.name }}</h3>
                  <p class="text-sm text-secondary-600 dark:text-secondary-400 flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    {{ station.location.address }}
                  </p>
                </div>
                <span
                  :class="{
                    'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700': station.status === 'Active',
                    'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700': station.status === 'Inactive',
                    'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700': station.status === 'Maintenance'
                  }"
                  class="px-3 py-1 text-xs font-medium rounded-full border"
                >
                  {{ station.status }}
                </span>
              </div>

              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4 mb-4">
                <div class="text-center">
                  <div class="text-lg font-semibold text-secondary-900 dark:text-white">{{ station.powerOutput }}</div>
                  <div class="text-xs text-secondary-500 dark:text-secondary-400">kW Power</div>
                </div>
                <div class="text-center">
                  <div class="text-lg font-semibold text-secondary-900 dark:text-white">${{ station.price }}</div>
                  <div class="text-xs text-secondary-500 dark:text-secondary-400">per kWh</div>
                </div>
                <div class="text-center">
                  <div class="text-lg font-semibold text-secondary-900 dark:text-white">{{ station.connectorType }}</div>
                  <div class="text-xs text-secondary-500 dark:text-secondary-400">Connector</div>
                </div>
              </div>

              <!-- Amenities (if any) -->
              <div v-if="station.amenities && station.amenities.length > 0" class="mb-4">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="amenity in station.amenities.slice(0, 3)"
                    :key="amenity"
                    class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                  >
                    {{ amenity }}
                  </span>
                  <span
                    v-if="station.amenities.length > 3"
                    class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary-100 text-secondary-600 dark:bg-secondary-700 dark:text-secondary-300"
                  >
                    +{{ station.amenities.length - 3 }} more
                  </span>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex space-x-2 pt-4 border-t border-secondary-100 dark:border-secondary-700">
                <button
                  @click="editStation(station)"
                  class="flex-1 inline-flex items-center justify-center px-3 py-2 border border-secondary-300 dark:border-secondary-600 shadow-sm text-sm font-medium rounded-lg text-secondary-700 dark:text-secondary-300 bg-white dark:bg-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                  Edit
                </button>
                <button
                  @click="deleteStation(station._id)"
                  class="flex-1 inline-flex items-center justify-center px-3 py-2 border border-red-300 dark:border-red-600 shadow-sm text-sm font-medium rounded-lg text-red-700 dark:text-red-300 bg-white dark:bg-secondary-700 hover:bg-red-50 dark:hover:bg-red-900/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                >
                  <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!loading && stations.length === 0" class="text-center py-16">
          <div class="mx-auto h-24 w-24 bg-secondary-100 dark:bg-secondary-700 rounded-full flex items-center justify-center mb-4">
            <svg class="h-12 w-12 text-secondary-400 dark:text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
          </div>
          <h3 class="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            {{ hasActiveFilters ? 'No stations found' : 'No charging stations yet' }}
          </h3>
          <p class="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
            {{ hasActiveFilters 
              ? 'Try adjusting your filters to find stations or create a new one.' 
              : 'Get started by adding your first charging station to the network.'
            }}
          </p>
          <div class="space-x-3">
            <button
              v-if="hasActiveFilters"
              @click="clearFilters"
              class="inline-flex items-center px-4 py-2 border border-secondary-300 dark:border-secondary-600 shadow-sm text-sm font-medium rounded-lg text-secondary-700 dark:text-secondary-300 bg-white dark:bg-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Clear Filters
            </button>
            <button
              @click="showAddModal = true"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Add Station
            </button>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-12">
          <div class="inline-flex items-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            <p class="text-secondary-600 dark:text-secondary-400">Loading stations...</p>
          </div>
        </div>
      </div>
    </main>

    <!-- Add/Edit Modal -->
    <StationModal
      v-if="showAddModal || editingStation"
      :station="editingStation"
      @close="closeModal"
      @save="handleSave"
      @notification="handleNotification"
    />

    <!-- Toast Notifications -->
    <ToastNotification
      v-if="notification.show"
      :type="notification.type"
      :message="notification.message"
      @close="closeNotification"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { stationsAPI } from '../utils/api'
import StationModal from '../components/StationModal.vue'
import ToastNotification from '../components/ToastNotification.vue'

const stations = ref([])
const loading = ref(false)
const showAddModal = ref(false)
const editingStation = ref(null)
const notification = ref({
  show: false,
  type: 'success',
  message: ''
})

const filters = ref({
  search: '',
  status: '',
  connectorType: '',
  minPower: '',
  maxPower: ''
})

// Debounced search function
let searchTimeout = null
const debouncedSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    loadStations()
  }, 500)
}

// Check if there are active filters
const hasActiveFilters = computed(() => {
  return filters.value.search || 
         filters.value.status || 
         filters.value.connectorType || 
         filters.value.minPower || 
         filters.value.maxPower
})

// Clear all filters
const clearFilters = () => {
  filters.value = {
    search: '',
    status: '',
    connectorType: '',
    minPower: '',
    maxPower: ''
  }
  loadStations()
}

const loadStations = async () => {
  loading.value = true
  try {
    const params = {}
    if (filters.value.search) params.search = filters.value.search
    if (filters.value.status) params.status = filters.value.status
    if (filters.value.connectorType) params.connectorType = filters.value.connectorType
    if (filters.value.minPower) params.minPower = filters.value.minPower
    if (filters.value.maxPower) params.maxPower = filters.value.maxPower

    const response = await stationsAPI.getAll(params)
    // Handle the response structure properly - the API returns stations array in response.data.stations
    stations.value = response.data.stations || response.data || []
  } catch (error) {
    console.error('Failed to load stations:', error)
    handleNotification({ type: 'error', message: 'Failed to load stations' })
  } finally {
    loading.value = false
  }
}

const editStation = (station) => {
  editingStation.value = { ...station }
}

const deleteStation = async (id) => {
  if (confirm('Are you sure you want to delete this station? This action cannot be undone.')) {
    // Show loading notification
    handleNotification({ type: 'info', message: 'Deleting station...' })
    
    try {
      await stationsAPI.delete(id)
      handleNotification({ type: 'success', message: 'Station deleted successfully!' })
      await loadStations() // Reload stations
    } catch (error) {
      console.error('Failed to delete station:', error)
      const errorMessage = error.response?.data?.message || 'Failed to delete station'
      handleNotification({ type: 'error', message: errorMessage })
    }
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingStation.value = null
}

const handleNotification = (notif) => {
  notification.value = {
    show: true,
    type: notif.type,
    message: notif.message
  }
  // Auto-hide success notifications after 3 seconds
  if (notif.type === 'success') {
    setTimeout(() => {
      notification.value.show = false
    }, 3000)
  }
}

const closeNotification = () => {
  notification.value.show = false
}

const handleSave = async () => {
  closeModal()
  // Reload stations to show the new/updated one
  await loadStations()
}

onMounted(() => {
  loadStations()
})
</script>
