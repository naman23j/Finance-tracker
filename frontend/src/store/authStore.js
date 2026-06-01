import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  register: async (formData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, formData)
      const { token, user } = response.data
      localStorage.setItem('token', token)
      set({ token, user, isLoading: false })
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Registration failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials)
      const { token, user } = response.data
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      set({ token, user, isLoading: false })
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Login failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    set({ user: null, token: null })
  },

  getCurrentUser: async () => {
    const token = localStorage.getItem('token')
    if (!token) return

    set({ isLoading: true })
    try {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      const response = await axios.get(`${API_BASE_URL}/auth/me`)
      set({ user: response.data.user, isLoading: false })
    } catch (error) {
      localStorage.removeItem('token')
      set({ error: 'Failed to fetch user', isLoading: false, token: null })
    }
  },

  updateProfile: async (profileData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.put(`${API_BASE_URL}/auth/profile`, profileData)
      set({ user: response.data.user, isLoading: false })
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Profile update failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  forgotPassword: async (email) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/forgot-password`, { email })
      set({ isLoading: false })
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to send OTP'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  resetPassword: async (email, otp, newPassword, confirmPassword) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        email,
        otp,
        newPassword,
        confirmPassword,
      })
      const { token } = response.data
      localStorage.setItem('token', token)
      set({ token, isLoading: false })
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Password reset failed'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  clearError: () => set({ error: null }),
}))

export default useAuthStore
