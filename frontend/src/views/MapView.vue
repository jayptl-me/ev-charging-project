<template>
  <div class="min-h-screen bg-secondary-50 dark:bg-secondary-900">
    <main class="flex h-[calc(100vh-4rem)]">
      <!-- Station List Sidebar -->
      <div class="w-1/3 min-w-80 bg-white dark:bg-secondary-800 border-r border-secondary-200 dark:border-secondary-700 flex flex-col">
        <!-- Header -->
        <div class="p-6 border-b border-secondary-200 dark:border-secondary-700">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
              <h3 class="text-lg font-semibold text-secondary-900 dark:text-white">Charging Stations</h3>
            </div>
            <span class="bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-300 text-sm px-2 py-1 rounded-full">
              {{ stations.length }}
            </span>
          </div>
          
          <!-- Add Station Button -->
          <button
            @click="showAddModal = true"
            class="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-sm transition-all duration-200 hover:shadow-md"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Add New Station
          </button>
        </div>

        <!-- Station List -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="loading" class="p-6">
            <div class="animate-pulse space-y-4">
              <div v-for="i in 3" :key="i" class="bg-secondary-200 dark:bg-secondary-700 h-20 rounded-lg"></div>
            </div>
          </div>
          
          <div v-else-if="stations.length === 0" class="p-6 text-center">
            <svg class="w-12 h-12 text-secondary-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
            <p class="text-secondary-600 dark:text-secondary-300 mb-2">No stations found</p>
            <p class="text-sm text-secondary-500 dark:text-secondary-400">Add your first charging station to get started</p>
          </div>
          
          <div v-else class="p-4 space-y-3">
            <div
              v-for="station in stations"
              :key="station._id"
              @click="selectStation(station)"
              :class="{
                'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-700': selectedStation?._id === station._id,
                'bg-white dark:bg-secondary-700 border-secondary-200 dark:border-secondary-600 hover:bg-secondary-50 dark:hover:bg-secondary-600': selectedStation?._id !== station._id
              }"
              class="p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1 min-w-0">
                  <h4 class="text-sm font-semibold text-secondary-900 dark:text-white truncate">{{ station.name }}</h4>
                  <p class="text-xs text-secondary-600 dark:text-secondary-300 mt-1 line-clamp-2">{{ station.location.address }}</p>
                </div>
                <div class="flex items-center ml-2">
                  <div
                    :class="{
                      'bg-green-500': station.status === 'Active',
                      'bg-red-500': station.status === 'Inactive',
                      'bg-yellow-500': station.status === 'Maintenance'
                    }"
                    class="w-3 h-3 rounded-full border-2 border-white shadow-sm"
                  ></div>
                </div>
              </div>
              
              <div class="flex items-center justify-between mt-3 pt-3 border-t border-secondary-200 dark:border-secondary-600">
                <div class="flex items-center space-x-3">
                  <span class="text-xs text-secondary-600 dark:text-secondary-300">{{ station.powerOutput }}kW</span>
                  <span class="text-xs text-secondary-600 dark:text-secondary-300">${{ station.price }}/kWh</span>
                </div>
                <span class="text-xs bg-secondary-100 dark:bg-secondary-600 text-secondary-700 dark:text-secondary-300 px-2 py-1 rounded-full">
                  {{ station.connectorType }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="p-4 border-t border-secondary-200 dark:border-secondary-700 bg-secondary-50 dark:bg-secondary-900">
          <p class="text-xs font-medium text-secondary-700 dark:text-secondary-300 mb-2">Status Legend</p>
          <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-xs text-secondary-600 dark:text-secondary-400">Active</span>
            </div>
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-red-500 rounded-full"></div>
              <span class="text-xs text-secondary-600 dark:text-secondary-400">Inactive</span>
            </div>
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span class="text-xs text-secondary-600 dark:text-secondary-400">Maintenance</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Map Container -->
      <div class="flex-1 relative">
        <div id="map" class="w-full h-full"></div>

        <!-- Station Details Popup -->
        <div
          v-if="selectedStation"
          class="absolute top-4 right-4 bg-white dark:bg-secondary-800 rounded-lg shadow-lg p-6 max-w-sm z-10 border border-secondary-200 dark:border-secondary-700"
        >
          <div class="flex justify-between items-start mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-secondary-900 dark:text-white mb-1">{{ selectedStation.name }}</h3>
              <p class="text-sm text-secondary-600 dark:text-secondary-300 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                {{ selectedStation.location.address }}
              </p>
            </div>
            <button
              @click="selectedStation = null"
              class="text-secondary-400 dark:text-secondary-500 hover:text-secondary-600 dark:hover:text-secondary-300 p-1 rounded transition-colors duration-200"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <div class="space-y-3">
            <div class="flex justify-between items-center py-2 border-b border-secondary-200 dark:border-secondary-700">
              <span class="text-sm text-secondary-600 dark:text-secondary-300">Status:</span>
              <span
                :class="{
                  'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-900/20 dark:border-green-700': selectedStation.status === 'Active',
                  'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900/20 dark:border-red-700': selectedStation.status === 'Inactive',
                  'text-yellow-600 bg-yellow-50 border-yellow-200 dark:text-yellow-400 dark:bg-yellow-900/20 dark:border-yellow-700': selectedStation.status === 'Maintenance'
                }"
                class="px-2 py-1 text-xs font-medium rounded-full border"
              >
                {{ selectedStation.status }}
              </span>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="text-center p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
                <div class="text-lg font-semibold text-secondary-900 dark:text-white">{{ selectedStation.powerOutput }}</div>
                <div class="text-xs text-secondary-500 dark:text-secondary-400">kW Power</div>
              </div>
              <div class="text-center p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
                <div class="text-lg font-semibold text-secondary-900 dark:text-white">${{ selectedStation.price }}</div>
                <div class="text-xs text-secondary-500 dark:text-secondary-400">per kWh</div>
              </div>
            </div>
            
            <div class="flex justify-between items-center py-2 border-b border-secondary-200 dark:border-secondary-700">
              <span class="text-sm text-secondary-600 dark:text-secondary-300">Connector:</span>
              <span class="text-sm font-medium text-secondary-900 dark:text-white">{{ selectedStation.connectorType }}</span>
            </div>
            
            <div v-if="selectedStation.description" class="pt-2">
              <p class="text-sm text-secondary-700 dark:text-secondary-300">{{ selectedStation.description }}</p>
            </div>
            
            <div v-if="selectedStation.amenities && selectedStation.amenities.length > 0" class="pt-2">
              <div class="flex flex-wrap gap-1">
                <span
                  v-for="amenity in selectedStation.amenities"
                  :key="amenity"
                  class="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-300 text-xs rounded-full"
                >
                  {{ amenity }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading Overlay -->
        <div
          v-if="loading"
          class="absolute inset-0 bg-secondary-900/50 dark:bg-secondary-900/70 flex items-center justify-center z-20"
        >
          <div class="bg-white dark:bg-secondary-800 rounded-lg p-6 shadow-lg border border-secondary-200 dark:border-secondary-700">
            <div class="flex items-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              <p class="text-secondary-700 dark:text-secondary-300">Loading map...</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Add Station Modal -->
    <StationModal
      v-if="showAddModal"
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
import { ref, onMounted, onUnmounted } from 'vue'
import mapboxgl from 'mapbox-gl'
import { stationsAPI } from '../utils/api'
import StationModal from '../components/StationModal.vue'
import ToastNotification from '../components/ToastNotification.vue'

const map = ref(null)
const loading = ref(true)
const selectedStation = ref(null)
const stations = ref([])
const markers = ref([])
const showAddModal = ref(false)
const notification = ref({
  show: false,
  type: 'success',
  message: ''
})

// Set Mapbox access token from environment variable
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'your-mapbox-token-here'

const loadStations = async () => {
  try {
    const response = await stationsAPI.getAll()
    // Handle the response structure properly - the API returns stations array in response.data.stations
    stations.value = response.data.stations || []
    addMarkersToMap()
  } catch (error) {
    console.error('Failed to load stations:', error)
    handleNotification({ type: 'error', message: 'Failed to load stations' })
  }
}

const selectStation = (station) => {
  selectedStation.value = station
  if (map.value && station.location?.coordinates) {
    map.value.flyTo({
      center: station.location.coordinates,
      zoom: 15,
      duration: 1000
    })
  }
}

const initializeMap = () => {
  map.value = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-98.5795, 39.8283], // Center of US
    zoom: 4
  })

  map.value.addControl(new mapboxgl.NavigationControl())
  map.value.addControl(new mapboxgl.FullscreenControl())

  map.value.on('load', () => {
    loading.value = false
    loadStations()
  })
}

const addMarkersToMap = () => {
  // Clear existing markers
  markers.value.forEach(marker => marker.remove())
  markers.value = []

  stations.value.forEach(station => {
    // Create custom marker element
    const el = document.createElement('div')
    el.className = 'marker'
    el.style.width = '30px'
    el.style.height = '30px'
    el.style.borderRadius = '50%'
    el.style.cursor = 'pointer'
    el.style.border = '2px solid white'
    el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)'
    el.style.transition = 'transform 0.2s ease'
    
    // Color based on status
    if (station.status === 'Active') {
      el.style.backgroundColor = '#10b981' // green
    } else if (station.status === 'Inactive') {
      el.style.backgroundColor = '#ef4444' // red
    } else {
      el.style.backgroundColor = '#f59e0b' // yellow
    }

    // Add hover effect
    el.addEventListener('mouseenter', () => {
      el.style.transform = 'scale(1.2)'
    })
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'scale(1)'
    })

    // Add click event
    el.addEventListener('click', () => {
      selectStation(station)
    })

    // Create marker
    const marker = new mapboxgl.Marker(el)
      .setLngLat(station.location.coordinates)
      .addTo(map.value)

    markers.value.push(marker)
  })

  // Fit map to show all markers if there are stations
  if (stations.value.length > 0) {
    const bounds = new mapboxgl.LngLatBounds()
    stations.value.forEach(station => {
      bounds.extend(station.location.coordinates)
    })
    map.value.fitBounds(bounds, { 
      padding: { top: 50, bottom: 50, left: 350, right: 50 } // Account for sidebar
    })
  }
}

const closeModal = () => {
  showAddModal.value = false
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
  try {
    showAddModal.value = false
    await loadStations() // Reload stations to show the new one
  } catch (error) {
    console.error('Failed to save station:', error)
    handleNotification({ type: 'error', message: 'Failed to save station' })
  }
}

onMounted(() => {
  initializeMap()
})

onUnmounted(() => {
  if (map.value) {
    map.value.remove()
  }
})
</script>
<style>
@import 'mapbox-gl/dist/mapbox-gl.css';

.marker {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.marker:hover {
  transform: scale(1.1);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
