<template>
  <div class="fixed inset-0 bg-secondary-600 dark:bg-black bg-opacity-50 dark:bg-opacity-70 overflow-y-auto w-full z-50 flex items-start justify-center pt-2 sm:pt-4 pb-4 sm:pb-8">
    <div class="relative bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl w-full max-w-6xl mx-2 sm:mx-4 transform transition-all border border-secondary-200 dark:border-secondary-700 my-2 sm:my-4">
      <!-- Header -->
      <div class="px-4 sm:px-6 py-4 border-b border-secondary-200 dark:border-secondary-700 flex justify-between items-center">
        <div>
          <h3 class="text-xl font-semibold text-secondary-900 dark:text-white">
            {{ isEditing ? 'Edit Station' : 'Add New Station' }}
          </h3>
          <p class="text-sm text-secondary-600 dark:text-secondary-300 mt-1">
            {{ isEditing ? 'Update station information' : 'Enter details for the new charging station' }}
          </p>
        </div>
        <button
          @click="$emit('close')"
          class="text-secondary-400 dark:text-secondary-500 hover:text-secondary-600 dark:hover:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700 rounded-lg p-2 transition-colors duration-200"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-3 sm:p-6">
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          <!-- Basic Information -->
          <div class="space-y-4">
            <h4 class="text-lg font-medium text-secondary-900 dark:text-white flex items-center">
              <svg class="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Basic Information
            </h4>
            
            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Station Name *</label>
              <input
                v-model="form.name"
                type="text"
                required
                minlength="3"
                maxlength="100"
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.name 
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20' 
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100'
                ]"
                placeholder="Enter station name"
                @input="validateField('name')"
                @blur="validateField('name')"
              />
              <p v-if="validationErrors.name" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.name }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Status *</label>
              <select
                v-model="form.status"
                required
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.status
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100 appearance-none'
                ]"
                @change="validateField('status')"
              >
                <option value="" disabled class="text-secondary-500 dark:text-secondary-400">Select status</option>
                <option value="Active" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Active</option>
                <option value="Inactive" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Inactive</option>
                <option value="Maintenance" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Maintenance</option>
              </select>
              <p v-if="validationErrors.status" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.status }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Description</label>
              <textarea
                v-model="form.description"
                rows="3"
                maxlength="500"
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.description
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100'
                ]"
                placeholder="Optional description"
                @input="validateField('description')"
                @blur="validateField('description')"
              ></textarea>
              <div class="flex justify-between mt-1">
                <p v-if="validationErrors.description" class="text-sm text-error-600 dark:text-error-400">
                  {{ validationErrors.description }}
                </p>
                <p class="text-xs text-secondary-500 dark:text-secondary-400 ml-auto">
                  {{ form.description.length }}/500 characters
                </p>
              </div>
            </div>
          </div>

          <!-- Technical Specifications -->
          <div class="space-y-4">
            <h4 class="text-lg font-medium text-secondary-900 dark:text-white flex items-center">
              <svg class="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
              Technical Specifications
            </h4>

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Power Output (kW) *</label>
              <input
                v-model.number="form.powerOutput"
                type="number"
                min="0.1"
                max="500"
                step="0.1"
                required
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.powerOutput
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100'
                ]"
                placeholder="50"
                @input="validateField('powerOutput')"
                @blur="validateField('powerOutput')"
              />
              <p v-if="validationErrors.powerOutput" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.powerOutput }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Connector Type *</label>
              <select
                v-model="form.connectorType"
                required
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.connectorType
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100 appearance-none'
                ]"
                @change="validateField('connectorType')"
              >
                <option value="" disabled class="text-secondary-500 dark:text-secondary-400">Select connector type</option>
                <option value="Type 1" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Type 1</option>
                <option value="Type 2" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Type 2</option>
                <option value="CCS" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">CCS</option>
                <option value="CHAdeMO" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">CHAdeMO</option>
                <option value="Tesla Supercharger" class="text-secondary-900 dark:text-secondary-100 bg-white dark:bg-secondary-700">Tesla Supercharger</option>
              </select>
              <p v-if="validationErrors.connectorType" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.connectorType }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Price per kWh ($)</label>
              <input
                v-model.number="form.price"
                type="number"
                step="0.01"
                min="0"
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.price
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100'
                ]"
                placeholder="0.30"
                @input="validateField('price')"
                @blur="validateField('price')"
              />
              <p v-if="validationErrors.price" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.price }}
              </p>
            </div>
          </div>

          <!-- Location Information -->
          <div class="xl:col-span-2 space-y-4">
            <h4 class="text-lg font-medium text-secondary-900 dark:text-white flex items-center">
              <svg class="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              Location Information
            </h4>
            
            <div class="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 rounded-lg p-3 mb-4">
              <p class="text-sm text-primary-700 dark:text-primary-300 flex items-center">
                <svg class="w-4 h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Place a pin on the map by clicking or search for a place name above to automatically get coordinates
              </p>
            </div>

            <MapSelector 
              :initialLatitude="form.latitude" 
              :initialLongitude="form.longitude"
              @update:coordinates="updateCoordinates"
              @update:address="form.address = $event"
            />

            <div>
              <label class="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Address *</label>
              <input
                v-model="form.address"
                type="text"
                required
                maxlength="200"
                :class="[
                  'w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200',
                  validationErrors.address
                    ? 'border-error-300 dark:border-error-600 bg-error-50 dark:bg-error-900/20'
                    : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700',
                  'text-secondary-900 dark:text-secondary-100'
                ]"
                placeholder="Enter complete address"
                @input="validateField('address')"
                @blur="validateField('address')"
              />
              <p v-if="validationErrors.address" class="mt-1 text-sm text-error-600 dark:text-error-400">
                {{ validationErrors.address }}
              </p>
            </div>
          </div>

          <!-- Amenities -->
          <div class="xl:col-span-2">
            <h4 class="text-lg font-medium text-secondary-900 dark:text-white flex items-center mb-4">
              <svg class="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
              Amenities
            </h4>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              <label v-for="amenity in availableAmenities" :key="amenity" class="flex items-center space-x-2 cursor-pointer">
                <input
                  v-model="form.amenities"
                  :value="amenity"
                  type="checkbox"
                  class="w-4 h-4 text-primary-600 bg-secondary-100 dark:bg-secondary-700 border-secondary-300 dark:border-secondary-600 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span class="text-sm text-secondary-700 dark:text-secondary-300">{{ amenity }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 sm:mt-6 p-3 sm:p-4 bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-700 rounded-lg">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-error-400 dark:text-error-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm text-error-600 dark:text-error-300">{{ error }}</p>
            </div>
          </div>
        </div>

        <!-- Form Validation Summary -->
        <div v-if="Object.keys(validationErrors).length > 0" class="mt-4 sm:mt-6 p-3 sm:p-4 bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-700 rounded-lg">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-warning-400 dark:text-warning-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm text-warning-600 dark:text-warning-300">Please fix the validation errors above</p>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-secondary-200 dark:border-secondary-700">
          <button
            type="button"
            @click="$emit('close')"
            :disabled="loading"
            class="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg text-sm font-medium text-secondary-700 dark:text-secondary-300 bg-white dark:bg-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="loading || !isFormValid"
            class="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 border border-transparent rounded-lg text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all duration-200"
          >
            <span v-if="loading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              {{ isEditing ? 'Updating...' : 'Creating...' }}
            </span>
            <span v-else>{{ isEditing ? 'Update Station' : 'Create Station' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { stationsAPI } from '../utils/api'
import MapSelector from './MapSelector.vue'

const props = defineProps({
  station: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'save', 'notification'])

const loading = ref(false)
const error = ref('')
const validationErrors = ref({})

const availableAmenities = ['WiFi', 'Restroom', 'Restaurant', 'Shopping', 'Parking', 'Covered', '24/7']

const form = ref({
  name: '',
  status: 'Active',
  powerOutput: '',
  connectorType: '',
  price: '',
  latitude: 37.7749,
  longitude: -122.4194,
  address: '',
  description: '',
  amenities: []
})

const isEditing = computed(() => !!props.station)

// Validation rules based on backend requirements
const validationRules = {
  name: {
    required: true,
    minLength: 3,
    maxLength: 100,
    message: 'Station name must be between 3 and 100 characters'
  },
  status: {
    required: true,
    enum: ['Active', 'Inactive', 'Maintenance'],
    message: 'Please select a valid status'
  },
  powerOutput: {
    required: true,
    min: 0.1,
    max: 500,
    message: 'Power output must be between 0.1 and 500 kW'
  },
  connectorType: {
    required: true,
    enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger'],
    message: 'Please select a valid connector type'
  },
  address: {
    required: true,
    maxLength: 200,
    message: 'Address is required and must be less than 200 characters'
  },
  description: {
    maxLength: 500,
    message: 'Description must be less than 500 characters'
  },
  price: {
    min: 0,
    message: 'Price must be a positive number'
  }
}

// Validate individual field with debouncing for better UX
const validateField = (fieldName) => {
  const value = form.value[fieldName]
  const rule = validationRules[fieldName]
  
  if (!rule) return

  // Clear previous error
  delete validationErrors.value[fieldName]

  // Required validation
  if (rule.required && (!value || value === '' || value === null || value === undefined)) {
    validationErrors.value[fieldName] = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`
    return
  }

  // Skip other validations if field is empty and not required
  if ((!value || value === '') && !rule.required) return

  // Length validations
  if (rule.minLength && String(value).length < rule.minLength) {
    validationErrors.value[fieldName] = rule.message
    return
  }
  
  if (rule.maxLength && String(value).length > rule.maxLength) {
    validationErrors.value[fieldName] = rule.message
    return
  }

  // Number validations
  if (rule.min !== undefined && (isNaN(value) || parseFloat(value) < rule.min)) {
    validationErrors.value[fieldName] = rule.message
    return
  }
  
  if (rule.max !== undefined && (isNaN(value) || parseFloat(value) > rule.max)) {
    validationErrors.value[fieldName] = rule.message
    return
  }

  // Enum validation
  if (rule.enum && !rule.enum.includes(value)) {
    validationErrors.value[fieldName] = rule.message
    return
  }
}

// Validate all fields
const validateForm = () => {
  validationErrors.value = {}
  Object.keys(validationRules).forEach(validateField)
  
  // Coordinate validation
  if (form.value.latitude < -90 || form.value.latitude > 90) {
    validationErrors.value.coordinates = 'Invalid coordinates'
  }
  if (form.value.longitude < -180 || form.value.longitude > 180) {
    validationErrors.value.coordinates = 'Invalid coordinates'
  }
  
  return Object.keys(validationErrors.value).length === 0
}

// Check if form is valid
const isFormValid = computed(() => {
  return form.value.name && 
         form.value.status &&
         form.value.powerOutput &&
         form.value.connectorType &&
         form.value.address &&
         form.value.latitude &&
         form.value.longitude &&
         Object.keys(validationErrors.value).length === 0
})

// Watch form fields for real-time validation
watch(() => form.value.name, () => validateField('name'))
watch(() => form.value.powerOutput, () => validateField('powerOutput'))
watch(() => form.value.connectorType, () => validateField('connectorType'))
watch(() => form.value.address, () => validateField('address'))
watch(() => form.value.description, () => validateField('description'))
watch(() => form.value.price, () => validateField('price'))

// Update coordinates from map selection
const updateCoordinates = (coords) => {
  form.value.latitude = coords.latitude
  form.value.longitude = coords.longitude
}

const showNotification = (type, message) => {
  emit('notification', { type, message })
}

const handleSubmit = async () => {
  // Validate form before submission
  if (!validateForm()) {
    showNotification('error', 'Please fix the validation errors before submitting')
    return
  }

  loading.value = true
  error.value = ''

  try {
    const stationData = {
      name: form.value.name.trim(),
      status: form.value.status,
      powerOutput: parseFloat(form.value.powerOutput),
      connectorType: form.value.connectorType,
      price: form.value.price ? parseFloat(form.value.price) : undefined,
      location: {
        type: 'Point',
        coordinates: [parseFloat(form.value.longitude), parseFloat(form.value.latitude)],
        address: form.value.address.trim()
      },
      description: form.value.description.trim(),
      amenities: form.value.amenities
    }

    if (isEditing.value) {
      await stationsAPI.update(props.station._id, stationData)
      showNotification('success', 'Station updated successfully!')
    } else {
      await stationsAPI.create(stationData)
      showNotification('success', 'Station created successfully!')
    }

    emit('save')
  } catch (err) {
    const errorMessage = err.response?.data?.message || 
                        err.response?.data?.errors?.[0]?.msg || 
                        'Failed to save station'
    error.value = errorMessage
    showNotification('error', errorMessage)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (props.station) {
    form.value = {
      name: props.station.name,
      status: props.station.status,
      powerOutput: props.station.powerOutput,
      connectorType: props.station.connectorType,
      price: props.station.price || '',
      latitude: props.station.location.coordinates[1],
      longitude: props.station.location.coordinates[0],
      address: props.station.location.address,
      description: props.station.description || '',
      amenities: props.station.amenities || []
    }
  }
})
</script>

<style scoped>
/* Custom dropdown styling */
select {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  padding-right: 2.5rem;
}

/* Dark mode dropdown arrow */
.dark select {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%9ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
}

/* Focus states for dropdowns */
select:focus {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%233b82f6' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
}

/* Responsive grid adjustments */
@media (max-width: 640px) {
  .grid {
    gap: 1rem;
  }
  
  .space-y-4 > * + * {
    margin-top: 1rem;
  }
}

/* Animation for modal */
@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.relative {
  animation: modalFadeIn 0.2s ease-out;
}
</style>
