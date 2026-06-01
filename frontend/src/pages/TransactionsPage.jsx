import { useState, useEffect } from 'react'
import { Filter, Download, Trash2, Plus } from 'lucide-react'
import transactionStore from '../store/transactionStore'
import lendingStore from '../store/lendingStore'
import borrowingStore from '../store/borrowingStore'
import { formatCurrency, formatDate } from '../utils/helpers'

function TransactionsPage() {
  const {
    transactions,
    isLoading,
    error,
    fetchTransactions,
    createTransaction,
    deleteTransaction,
  } = transactionStore()

  const { lendings } = lendingStore()
  const { borrowings } = borrowingStore()

  const [filterType, setFilterType] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    amount: '',
    transactionType: 'lending',
    lendingId: '',
    borrowingId: '',
    paymentMethod: 'upi',
    remarks: '',
  })

  useEffect(() => {
    fetchTransactions()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createTransaction({
        ...formData,
        amount: parseFloat(formData.amount),
      })
      setFormData({
        amount: '',
        transactionType: 'lending',
        lendingId: '',
        borrowingId: '',
        paymentMethod: 'upi',
        remarks: '',
      })
      setShowForm(false)
      fetchTransactions()
    } catch (err) {
      console.error('Error creating transaction:', err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this transaction?')) {
      await deleteTransaction(id)
      fetchTransactions()
    }
  }

  const filteredTransactions = transactions.filter((t) => {
    if (filterType === 'all') return true
    return t.transactionType === filterType
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">View all transaction history</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={20} />
            Export
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            New Transaction
          </button>
        </div>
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
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New Transaction</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <select
                value={formData.transactionType}
                onChange={(e) => {
                  setFormData({ ...formData, transactionType: e.target.value, lendingId: '', borrowingId: '' })
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="lending">Lending Payment</option>
                <option value="borrowing">Borrowing Payment</option>
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              />
              <select
                value={formData.transactionType === 'lending' ? formData.lendingId : formData.borrowingId}
                onChange={(e) => {
                  if (formData.transactionType === 'lending') {
                    setFormData({ ...formData, lendingId: e.target.value })
                  } else {
                    setFormData({ ...formData, borrowingId: e.target.value })
                  }
                }}
                required
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select {formData.transactionType === 'lending' ? 'Lending' : 'Borrowing'}</option>
                {(formData.transactionType === 'lending' ? lendings : borrowings).map((item) => (
                  <option key={item._id} value={item._id}>
                    {formData.transactionType === 'lending' ? item.borrowerName : item.lenderName} - {formatCurrency(item.amountGiven || item.amountBorrowed)}
                  </option>
                ))}
              </select>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="cheque">Cheque</option>
                <option value="online">Online</option>
              </select>
            </div>
            <textarea
              placeholder="Remarks"
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              rows="2"
            />
            <div className="flex gap-2">
              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? 'Processing...' : 'Record Transaction'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'lending', 'borrowing'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
              filterType === type
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-300'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Transactions Table */}
      {filteredTransactions.length > 0 ? (
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Method</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-mono text-sm">{transaction.transactionId}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      transaction.transactionType === 'lending'
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
                        : 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200'
                    }`}>
                      {transaction.transactionType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-semibold">{formatCurrency(transaction.amount)}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 capitalize">{transaction.paymentMethod}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{formatDate(transaction.paymentDate)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      transaction.status === 'completed'
                        ? 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(transaction._id)}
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
          <p className="text-gray-600 dark:text-gray-400">No transactions found. Record your first payment!</p>
        </div>
      )}
    </div>
  )
}

export default TransactionsPage
