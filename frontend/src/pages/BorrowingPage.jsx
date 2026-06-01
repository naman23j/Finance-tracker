import { useState, useEffect } from 'react'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import borrowingStore from '../store/borrowingStore'
import { formatCurrency, formatDate } from '../utils/helpers'

function BorrowingPage() {
  const {
    borrowings,
    isLoading,
    error,
    fetchBorrowings,
    createBorrowing,
    deleteBorrowing,
  } = borrowingStore()

  const [showForm, setShowForm] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')
  const [formData, setFormData] = useState({
    lenderName: '',
    lenderPhone: '',
    lenderAddress: '',
    amountBorrowed: '',
    interestRate: '',
    interestType: 'monthly',
    dueDate: '',
    notes: '',
  })

  useEffect(() => {
    fetchBorrowings()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createBorrowing({
        ...formData,
        amountBorrowed: parseFloat(formData.amountBorrowed),
        interestRate: parseFloat(formData.interestRate) || 0,
      })
      setFormData({
        lenderName: '',
        lenderPhone: '',
        lenderAddress: '',
        amountBorrowed: '',
        interestRate: '',
        interestType: 'monthly',
        dueDate: '',
        notes: '',
      })
      setShowForm(false)
      fetchBorrowings()
    } catch (err) {
      console.error('Error creating borrowing:', err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      await deleteBorrowing(id)
      fetchBorrowings()
    }
  }

  const filteredBorrowings = borrowings.filter(
    (b) => filterStatus === 'all' || b.status === filterStatus
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Borrowing</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track money you owe</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          New Borrowing
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-danger-50 border border-danger-200 dark:bg-danger-900 dark:border-danger-700 text-danger-800 dark:text-danger-200 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="card p-6 bg-gray-50 dark:bg-gray-800">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add Borrowing Record</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Lender Name"
                value={formData.lenderName}
                onChange={(e) => setFormData({ ...formData, lenderName: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="tel"
                placeholder="Lender Phone"
                value={formData.lenderPhone}
                onChange={(e) => setFormData({ ...formData, lenderPhone: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="number"
                placeholder="Amount Borrowed"
                value={formData.amountBorrowed}
                onChange={(e) => setFormData({ ...formData, amountBorrowed: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <input
                type="number"
                placeholder="Interest Rate (%)"
                value={formData.interestRate}
                onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <select
                value={formData.interestType}
                onChange={(e) => setFormData({ ...formData, interestType: e.target.value })}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="simple">Simple</option>
                <option value="compound">Compound</option>
                <option value="daily">Daily</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
            </div>
            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              rows="2"
            />
            <div className="flex gap-2">
              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? 'Creating...' : 'Create Borrowing'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Status Filters */}
      <div className="flex gap-2">
        {['all', 'active', 'completed', 'overdue'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
              filterStatus === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-300'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Borrowings Table */}
      {filteredBorrowings.length > 0 ? (
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Lender</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Remaining</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Due Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredBorrowings.map((borrowing) => (
                <tr key={borrowing._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{borrowing.lenderName}</td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-semibold">
                    {formatCurrency(borrowing.amountBorrowed)}
                  </td>
                  <td className="px-6 py-4 text-danger-600 font-semibold">
                    {formatCurrency(borrowing.remainingBalance)}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {formatDate(borrowing.dueDate)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(borrowing.status)}`}>
                      {borrowing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 rounded">
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(borrowing._id)}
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
          <p className="text-gray-600 dark:text-gray-400">No borrowing records found</p>
        </div>
      )}
    </div>
  )
}

export default BorrowingPage

