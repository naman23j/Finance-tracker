import { create } from 'zustand'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || axios.defaults.headers.common['Authorization']?.split(' ')[1]
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const customerStore = create((set) => ({
  customers: [],
  selectedCustomer: null,
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },

  fetchCustomers: async (params = {}) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/customers`, {
        headers: getAuthHeaders(),
        params: { page: 1, limit: 10, ...params },
      })
      set({
        customers: response.data.customers || [],
        pagination: response.data.pagination || { page: 1, limit: 10, total: 0, pages: 0 },
        isLoading: false,
      })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch customers', isLoading: false })
    }
  },

  createCustomer: async (customerData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/customers`, customerData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        customers: [response.data.customer, ...state.customers],
        isLoading: false,
      }))
      return response.data.customer
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to create customer', isLoading: false })
      throw error
    }
  },

  getCustomer: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/customers/${id}`, {
        headers: getAuthHeaders(),
      })
      set({ selectedCustomer: response.data.customer, isLoading: false })
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch customer', isLoading: false })
    }
  },

  updateCustomer: async (id, customerData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.put(`${API_BASE_URL}/customers/${id}`, customerData, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        customers: state.customers.map((c) => (c._id === id ? response.data.customer : c)),
        selectedCustomer: response.data.customer,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to update customer', isLoading: false })
    }
  },

  deleteCustomer: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await axios.delete(`${API_BASE_URL}/customers/${id}`, {
        headers: getAuthHeaders(),
      })
      set((state) => ({
        customers: state.customers.filter((c) => c._id !== id),
        selectedCustomer: null,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to delete customer', isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))

export default customerStore
