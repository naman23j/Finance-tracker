import { useState, useEffect } from 'react'
import { Plus, Search, Trash2, Eye } from 'lucide-react'
import customerStore from '../store/customerStore'
import { formatCurrency } from '../utils/helpers'

function CustomersPage() {
  const {
    customers,
    isLoading,
    error,
    fetchCustomers,
    createCustomer,
    deleteCustomer,
    clearError,
  } = customerStore()

  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: { street: '', city: '', state: '', zipCode: '' },
    notes: '',
  })

  useEffect(() => {
    fetchCustomers()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createCustomer(formData)
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: { street: '', city: '', state: '', zipCode: '' },
        notes: '',
      })
      setShowForm(false)
      fetchCustomers()
    } catch (err) {
      console.error('Error creating customer:', err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      await deleteCustomer(id)
      fetchCustomers()
    }
  }

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Customers</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage all your customers</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          New Customer
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-danger-50 border border-danger-200 dark:bg-danger-900 dark:border-danger-700 text-danger-800 dark:text-danger-200 px-4 py-3 rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button onClick={clearError} className="text-danger-800 dark:text-danger-200 font-bold">×</button>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="card p-6 bg-gray-50 dark:bg-gray-800">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New Customer</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Customer Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="text"
                placeholder="Street"
                value={formData.address.street}
                onChange={(e) => setFormData({
                  ...formData,
                  address: { ...formData.address, street: e.target.value }
                })}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
            </div>
            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              rows="3"
            />
            <div className="flex gap-2">
              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? 'Creating...' : 'Create Customer'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search customers by name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* Customers Table */}
      {filteredCustomers.length > 0 ? (
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Borrowed</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Outstanding</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCustomers.map((customer) => (
                <tr key={customer._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{customer.name}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{customer.phone}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{customer.email || '-'}</td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white">{formatCurrency(customer.totalBorrowed)}</td>
                  <td className="px-6 py-4 text-danger-600 font-semibold">{formatCurrency(customer.outstandingBalance)}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 rounded">
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(customer._id)}
                      className="p-2 text-danger-600 hover:bg-danger-50 dark:hover:bg-danger-900 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No customers found. Click "New Customer" to get started!</p>
        </div>
      )}
    </div>
  )
}

export default CustomersPage
