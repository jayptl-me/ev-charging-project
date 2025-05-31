<template>
  <div>
    <div class="mb-4">
      <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Location Search</label>
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-secondary-400 dark:text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <input
          v-model="searchQuery"
          @input="handleSearch"
          type="text"
          class="w-full pl-10 pr-12 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
          placeholder="Search for a location or address..."
        />
        <div class="absolute inset-y-0 right-0 flex items-center">
          <button 
            v-if="searchQuery" 
            @click="clearSearch" 
            class="p-2 text-secondary-400 dark:text-secondary-500 hover:text-secondary-600 dark:hover:text-secondary-300"
            title="Clear search"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <div v-if="loading" class="pr-3 flex items-center">
            <svg class="animate-spin h-5 w-5 text-secondary-400 dark:text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Search Results -->
      <div v-if="searchResults.length > 0" class="absolute z-10 w-full bg-white dark:bg-secondary-800 mt-1 rounded-md shadow-lg max-h-60 overflow-auto border border-secondary-200 dark:border-secondary-600">
        <ul class="py-1">
          <li 
            v-for="(result, index) in searchResults" 
            :key="index" 
            @click="selectLocation(result)"
            class="px-4 py-2 hover:bg-secondary-50 dark:hover:bg-secondary-700 cursor-pointer text-sm text-secondary-900 dark:text-secondary-100"
          >
            {{ result.place_name }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Map Container with Instructions Overlay -->
    <div class="relative">
      <div 
        id="location-selector-map" 
        class="w-full h-60 rounded-lg border border-secondary-300 dark:border-secondary-600 mb-4"
      ></div>
      
      <div 
        v-if="showMapInstructions" 
        class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-lg cursor-pointer"
        @click="dismissInstructions"
      >
        <div class="bg-white dark:bg-secondary-800 p-4 rounded-lg shadow-lg max-w-xs text-center border border-secondary-200 dark:border-secondary-700">
          <p class="text-sm text-secondary-700 dark:text-secondary-300">
            <span class="font-medium">Click on the map</span> to place a pin or <span class="font-medium">search for a location</span> above.
          </p>
        </div>
      </div>
    </div>
    
    <p class="text-sm text-secondary-600 dark:text-secondary-400 mb-4 flex items-center">
      <svg class="w-4 h-4 mr-1 text-primary-500 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      Click on the map to set the location or search for an address above.
    </p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Latitude *</label>
        <input
          v-model.number="latitude"
          type="number"
          step="any"
          min="-90"
          max="90"
          required
          class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
          placeholder="37.7749"
          @input="updateMarkerFromInputs"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Longitude *</label>
        <input
          v-model.number="longitude"
          type="number"
          step="any"
          min="-180"
          max="180"
          required
          class="w-full border border-secondary-300 dark:border-secondary-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100"
          placeholder="-122.4194"
          @input="updateMarkerFromInputs"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import mapboxgl from 'mapbox-gl'
import debounce from 'lodash/debounce'

const props = defineProps({
  initialLatitude: {
    type: Number,
    default: 37.7749
  },
  initialLongitude: {
    type: Number,
    default: -122.4194
  }
})

const emit = defineEmits(['update:coordinates', 'update:address'])

const map = ref(null)
const marker = ref(null)
const searchQuery = ref('')
const searchResults = ref([])
const loading = ref(false)
const latitude = ref(props.initialLatitude)
const longitude = ref(props.initialLongitude)
const showMapInstructions = ref(true)

// Set Mapbox access token from environment variable
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

// Initialize map
const initializeMap = () => {
  // Create map instance
  map.value = new mapboxgl.Map({
    container: 'location-selector-map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [props.initialLongitude, props.initialLatitude],
    zoom: 13
  })

  // Add navigation controls
  map.value.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right')

  // Create marker
  marker.value = new mapboxgl.Marker({ 
    draggable: true,
    color: '#3b82f6' // Blue color to make it more visible
  })
    .setLngLat([props.initialLongitude, props.initialLatitude])
    .addTo(map.value)

  // Handle marker drag end
  marker.value.on('dragend', () => {
    const lngLat = marker.value.getLngLat()
    updateCoordinates(lngLat.lat, lngLat.lng)
    reverseGeocode(lngLat.lat, lngLat.lng)
    showMapInstructions.value = false
  })

  // Handle map click to reposition marker
  map.value.on('click', (e) => {
    marker.value.setLngLat(e.lngLat)
    updateCoordinates(e.lngLat.lat, e.lngLat.lng)
    reverseGeocode(e.lngLat.lat, e.lngLat.lng)
    showMapInstructions.value = false
  })

  // When map loads, reverse geocode to get address
  map.value.on('load', () => {
    if (props.initialLatitude && props.initialLongitude) {
      reverseGeocode(props.initialLatitude, props.initialLongitude)
      
      // If we have initial coordinates, don't show the instructions
      if (props.initialLatitude !== 37.7749 || props.initialLongitude !== -122.4194) {
        showMapInstructions.value = false
      }
    }
  })
}

// Clear search input
const clearSearch = () => {
  searchQuery.value = ''
  searchResults.value = []
}

// Dismiss map instructions
const dismissInstructions = () => {
  showMapInstructions.value = false
}

// Update marker position from input fields
const updateMarkerFromInputs = () => {
  if (latitude.value && longitude.value && map.value && marker.value) {
    marker.value.setLngLat([longitude.value, latitude.value])
    map.value.flyTo({
      center: [longitude.value, latitude.value],
      zoom: 13
    })
    updateCoordinates(latitude.value, longitude.value)
    reverseGeocode(latitude.value, longitude.value)
    showMapInstructions.value = false
  }
}

// Update coordinates in parent component
const updateCoordinates = (lat, lng) => {
  latitude.value = lat
  longitude.value = lng
  emit('update:coordinates', { latitude: lat, longitude: lng })
}

// Handle search with debounce
const handleSearch = debounce(async () => {
  if (!searchQuery.value || searchQuery.value.length < 3) {
    searchResults.value = []
    return
  }

  try {
    loading.value = true
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery.value)}.json?access_token=${mapboxgl.accessToken}&limit=5`
    )
    const data = await response.json()
    searchResults.value = data.features || []
  } catch (error) {
    console.error('Geocoding error:', error)
  } finally {
    loading.value = false
  }
}, 500)

// Handle location selection from search results
const selectLocation = (result) => {
  const [lng, lat] = result.center
  
  // Update marker and map
  marker.value.setLngLat([lng, lat])
  map.value.flyTo({
    center: [lng, lat],
    zoom: 15
  })
  
  // Update coordinates
  updateCoordinates(lat, lng)
  
  // Update address
  emit('update:address', result.place_name)
  
  // Clear search results
  searchQuery.value = result.place_name
  searchResults.value = []
  showMapInstructions.value = false
}

// Reverse geocode to get address from coordinates
const reverseGeocode = async (lat, lng) => {
  try {
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${mapboxgl.accessToken}&limit=1`
    )
    const data = await response.json()
    if (data.features && data.features.length > 0) {
      emit('update:address', data.features[0].place_name)
    }
  } catch (error) {
    console.error('Reverse geocoding error:', error)
  }
}

// Watch for changes in initial props
watch(() => props.initialLatitude, (newVal) => {
  if (newVal && newVal !== latitude.value) {
    latitude.value = newVal
    updateMarkerFromInputs()
  }
})

watch(() => props.initialLongitude, (newVal) => {
  if (newVal && newVal !== longitude.value) {
    longitude.value = newVal
    updateMarkerFromInputs()
  }
})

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

.mapboxgl-ctrl-geocoder {
  width: 100% !important;
  max-width: none !important;
  font-size: 14px !important;
  box-shadow: none !important;
  border: 1px solid #e5e7eb !important;
}
</style>
