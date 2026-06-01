import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, Eye } from 'lucide-react'
import useLendingStore from '../store/lendingStore'
import { formatCurrency } from '../utils/helpers'

function LendingPage() {
  const { lendings, fetchLendings, createLending, deleteLending, isLoading } = useLendingStore()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [formData, setFormData] = useState({
    borrowerName: '',
    borrowerPhone: '',
    borrowerAddress: '',
    amountGiven: '',
    interestRate: '',
    interestType: 'monthly',
    dueDate: '',
    notes: '',
  })

  useEffect(() => {
    fetchLendings({ status: filter !== 'all' ? filter : undefined })
  }, [filter])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createLending(formData)
      setFormData({
        borrowerName: '',
        borrowerPhone: '',
        borrowerAddress: '',
        amountGiven: '',
        interestRate: '',
        interestType: 'monthly',
        dueDate: '',
        notes: '',
      })
      setShowForm(false)
      fetchLendings()
    } catch (error) {
      console.error('Error creating lending:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteLending(id)
        fetchLendings()
      } catch (error) {
        console.error('Error deleting lending:', error)
      }
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
      case 'overdue':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-900/20 text-gray-700 dark:text-gray-300'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Lending</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage money you've lent to others</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          New Lending
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Add New Lending Record</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="borrowerName"
              placeholder="Borrower Name"
              value={formData.borrowerName}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="tel"
              name="borrowerPhone"
              placeholder="Phone Number"
              value={formData.borrowerPhone}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="text"
              name="borrowerAddress"
              placeholder="Address"
              value={formData.borrowerAddress}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white col-span-2"
            />
            <input
              type="number"
              name="amountGiven"
              placeholder="Amount Given"
              value={formData.amountGiven}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
            <input
              type="number"
              name="interestRate"
              placeholder="Interest Rate (%)"
              value={formData.interestRate}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <select
              name="interestType"
              value={formData.interestType}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            >
              <option value="simple">Simple Interest</option>
              <option value="compound">Compound Interest</option>
              <option value="daily">Daily Interest</option>
              <option value="monthly">Monthly Interest</option>
              <option value="yearly">Yearly Interest</option>
            </select>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
            <textarea
              name="notes"
              placeholder="Notes"
              value={formData.notes}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white col-span-2"
              rows="2"
            />
            <div className="col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 btn-primary"
              >
                Create Lending
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2">
        {['all', 'active', 'completed', 'overdue'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
              filter === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Lending List */}
      <div className="card">
        {lendings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Borrower</th>
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Amount</th>
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Pending</th>
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Due Date</th>
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-gray-900 dark:text-white font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lendings.map((lending) => (
                  <tr key={lending._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{lending.borrowerName}</td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">
                      {formatCurrency(lending.amountGiven)}
                    </td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white">
                      {formatCurrency(lending.pendingAmount)}
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {new Date(lending.dueDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(lending.status)}`}>
                        {lending.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                          <Eye size={16} className="text-gray-600 dark:text-gray-400" />
                        </button>
                        <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                          <Edit2 size={16} className="text-gray-600 dark:text-gray-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(lending._id)}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} className="text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-8 text-gray-600 dark:text-gray-400">No lending records found</p>
        )}
      </div>
    </div>
  )
}

export default LendingPage
