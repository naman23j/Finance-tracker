import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || axios.defaults.headers.common['Authorization']?.split(' ')[1]
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const transactionStore = create((set) => ({
  transactions: [],
  selectedTransaction: null,
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },
  summary: { totalAmount: 0, count: 0 },

  fetchTransactions: async (params = {}) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/transactions`, {
        headers: getAuthHeaders(),
        params: { page: 1, limit: 10, ...params },
      })
      set({
        transactions: response.data.transactions || [],
        pagination: response.data.pagination || { page: 1, limit: 10, total: 0, pages: 0 },
        summary: response.data.summary || { totalAmount: 0, count: 0 },
        isLoading: false,
      })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch transactions', isLoading: false })
    }
  },

  createTransaction: async (transactionData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/transactions`, transactionData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        transactions: [response.data.transaction, ...state.transactions],
        isLoading: false,
      }))
      return response.data.transaction
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to create transaction', isLoading: false })
      throw error
    }
  },

  getTransaction: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/transactions/${id}`, {
        headers: getAuthHeaders(),
      })
      set({ selectedTransaction: response.data.transaction, isLoading: false })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch transaction', isLoading: false })
    }
  },

  deleteTransaction: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await axios.delete(`${API_BASE_URL}/transactions/${id}`, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        transactions: state.transactions.filter((t) => t._id !== id),
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to delete transaction', isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))

export default transactionStore
