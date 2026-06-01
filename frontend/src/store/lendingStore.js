import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || axios.defaults.headers.common['Authorization']?.split(' ')[1]
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export const useLendingStore = create((set) => ({
  lendings: [],
  selectedLending: null,
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0 },

  fetchLendings: async (params = {}) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/lending`, {
        params,
        headers: getAuthHeaders(),
      })
      set({
        lendings: response.data.lendings,
        pagination: response.data.pagination,
        isLoading: false,
      })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch lendings', isLoading: false })
      throw error
    }
  },

  createLending: async (lendingData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/lending`, lendingData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        lendings: [response.data.lending, ...state.lendings],
        isLoading: false,
      }))
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to create lending'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  getLending: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/lending/${id}`, {
        headers: getAuthHeaders(),
      })
      set({ selectedLending: response.data.lending, isLoading: false })
      return response.data
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch lending', isLoading: false })
      throw error
    }
  },

  updateLending: async (id, updateData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.put(`${API_BASE_URL}/lending/${id}`, updateData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        lendings: state.lendings.map((l) => (l._id === id ? response.data.lending : l)),
        selectedLending:
          state.selectedLending?._id === id ? response.data.lending : state.selectedLending,
        isLoading: false,
      }))
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to update lending'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  deleteLending: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.delete(`${API_BASE_URL}/lending/${id}`, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        lendings: state.lendings.filter((l) => l._id !== id),
        selectedLending: state.selectedLending?._id === id ? null : state.selectedLending,
        isLoading: false,
      }))
      return response.data
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to delete lending'
      set({ error: errorMsg, isLoading: false })
      throw error
    }
  },

  clearError: () => set({ error: null }),
}))

export default useLendingStore
