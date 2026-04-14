import { create } from 'zustand'
import API from '../utils/axios'
import toast from 'react-hot-toast'

const useAuthStore = create((set, get) => ({
  user:    JSON.parse(localStorage.getItem('techshop_user') || 'null'),
  token:   localStorage.getItem('techshop_token') || null,
  loading: false,

  register: async (data) => {
    set({ loading: true })
    try {
      const res = await API.post('/auth/register', data)
      const { token, user } = res.data
      localStorage.setItem('techshop_token', token)
      localStorage.setItem('techshop_user', JSON.stringify(user))
      set({ user, token, loading: false })
      toast.success(`Welcome to TechShop, ${user.name}! ⚡`)
      return { success: true, role: user.role }
    } catch (err) {
      set({ loading: false })
      toast.error(err.response?.data?.message || 'Registration failed')
      return { success: false }
    }
  },

  login: async (data) => {
    set({ loading: true })
    try {
      const res = await API.post('/auth/login', data)
      const { token, user } = res.data
      localStorage.setItem('techshop_token', token)
      localStorage.setItem('techshop_user', JSON.stringify(user))
      set({ user, token, loading: false })
      toast.success(`Welcome back, ${user.name}! ⚡`)
      return { success: true, role: user.role }
    } catch (err) {
      set({ loading: false })
      toast.error(err.response?.data?.message || 'Login failed')
      return { success: false }
    }
  },

  logout: () => {
    localStorage.removeItem('techshop_token')
    localStorage.removeItem('techshop_user')
    set({ user: null, token: null })
    toast.success('Logged out')
  },

  updateUser: (user) => {
    localStorage.setItem('techshop_user', JSON.stringify(user))
    set({ user })
  },
}))

export default useAuthStore
