import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || axios.defaults.headers.common['Authorization']?.split(' ')[1]
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export const useDashboardStore = create((set) => ({
  stats: null,
  cashFlow: [],
  interestIncome: null,
  collectionRate: null,
  topBorrowers: [],
  isLoading: false,
  error: null,

  fetchDashboardStats: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/stats`, {
        headers: getAuthHeaders(),
      })
      set({ stats: response.data.stats, isLoading: false })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch stats', isLoading: false })
    }
  },

  fetchCashFlow: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/cash-flow`, {
        headers: getAuthHeaders(),
      })
      set({ cashFlow: response.data.cashFlow })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch cash flow' })
    }
  },

  fetchInterestIncome: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/interest`, {
        headers: getAuthHeaders(),
      })
      set({ interestIncome: response.data.interest })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch interest income' })
    }
  },

  fetchCollectionRate: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/collection-rate`, {
        headers: getAuthHeaders(),
      })
      set({ collectionRate: response.data })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch collection rate' })
    }
  },

  fetchTopBorrowers: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/top-borrowers`, {
        headers: getAuthHeaders(),
      })
      set({ topBorrowers: response.data.topBorrowers })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch top borrowers' })
    }
  },

  clearError: () => set({ error: null }),
}))

export default useDashboardStore
