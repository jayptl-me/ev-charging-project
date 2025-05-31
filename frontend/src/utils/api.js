import axios from 'axios'
import { getToken, removeToken } from './auth'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me')
}

// Stations API
export const stationsAPI = {
  getAll: (params = {}) => api.get('/stations', { params }),
  getById: (id) => api.get(`/stations/${id}`),
  create: (stationData) => api.post('/stations', stationData),
  update: (id, stationData) => api.put(`/stations/${id}`, stationData),
  delete: (id) => api.delete(`/stations/${id}`)
}

// User Preferences API
export const preferencesAPI = {
  get: () => api.get('/preferences'),
  update: (preferences) => api.put('/preferences', preferences)
}

export default api
