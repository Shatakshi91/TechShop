import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('techshop_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url || ''
    const is401 = error.response?.status === 401
    const isAuthRoute = url.includes('/auth/login') || url.includes('/auth/register')
    if (is401 && !isAuthRoute) {
      localStorage.removeItem('techshop_token')
      localStorage.removeItem('techshop_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default API
