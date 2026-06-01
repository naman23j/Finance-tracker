import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || axios.defaults.headers.common['Authorization']?.split(' ')[1]
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const borrowingStore = create((set) => ({
  borrowings: [],
  selectedBorrowing: null,
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },
  summary: { totalBorrowed: 0, totalRepaid: 0, totalRemaining: 0, count: 0 },

  fetchBorrowings: async (params = {}) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/borrowing`, {
        headers: getAuthHeaders(),
        params: { page: 1, limit: 10, ...params },
      })
      set({
        borrowings: response.data.borrowings || [],
        pagination: response.data.pagination || { page: 1, limit: 10, total: 0, pages: 0 },
        summary: response.data.summary || { totalBorrowed: 0, totalRepaid: 0, totalRemaining: 0, count: 0 },
        isLoading: false,
      })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch borrowings', isLoading: false })
    }
  },

  createBorrowing: async (borrowingData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/borrowing`, borrowingData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        borrowings: [response.data.borrowing, ...state.borrowings],
        isLoading: false,
      }))
      return response.data.borrowing
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to create borrowing', isLoading: false })
      throw error
    }
  },

  getBorrowing: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/borrowing/${id}`, {
        headers: getAuthHeaders(),
      })
      set({ selectedBorrowing: response.data.borrowing, isLoading: false })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch borrowing', isLoading: false })
    }
  },

  updateBorrowing: async (id, borrowingData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.put(`${API_BASE_URL}/borrowing/${id}`, borrowingData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        borrowings: state.borrowings.map((b) => (b._id === id ? response.data.borrowing : b)),
        selectedBorrowing: response.data.borrowing,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to update borrowing', isLoading: false })
    }
  },

  deleteBorrowing: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await axios.delete(`${API_BASE_URL}/borrowing/${id}`, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        borrowings: state.borrowings.filter((b) => b._id !== id),
        selectedBorrowing: null,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to delete borrowing', isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))

export default borrowingStore
