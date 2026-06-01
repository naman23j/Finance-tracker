import { useEffect } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Users, DollarSign, AlertCircle, Clock } from 'lucide-react'
import useDashboardStore from '../store/dashboardStore'
import { formatCurrency } from '../utils/helpers'

function DashboardPage() {
  const {
    stats,
    cashFlow,
    interestIncome,
    collectionRate,
    topBorrowers,
    fetchDashboardStats,
    fetchCashFlow,
    fetchInterestIncome,
    fetchCollectionRate,
    fetchTopBorrowers,
  } = useDashboardStore()

  useEffect(() => {
    fetchDashboardStats()
    fetchCashFlow()
    fetchInterestIncome()
    fetchCollectionRate()
    fetchTopBorrowers()
  }, [])

  const COLORS = ['#0ea5e9', '#ec4899', '#f59e0b', '#10b981', '#6366f1']

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome to your finance overview</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Given */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Money Given</h3>
            <TrendingUp className="text-success-600" size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(stats?.lending?.totalGiven || 0)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Pending: {formatCurrency(stats?.lending?.totalPending || 0)}
          </p>
        </div>

        {/* Total Borrowed */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Money Borrowed</h3>
            <TrendingDown className="text-danger-600" size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(stats?.borrowing?.totalBorrowed || 0)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Remaining: {formatCurrency(stats?.borrowing?.totalRemaining || 0)}
          </p>
        </div>

        {/* Total Customers */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Customers</h3>
            <Users className="text-primary-600" size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats?.totalCustomers || 0}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Active: {stats?.lending?.activeCount || 0}
          </p>
        </div>

        {/* Interest Earned */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Interest Earned</h3>
            <DollarSign className="text-warning-600" size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(interestIncome?.totalInterest || 0)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Outstanding: {formatCurrency(interestIncome?.activeInterest || 0)}
          </p>
        </div>
      </div>

      {/* Alerts */}
      {stats?.overdueLoans?.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="text-red-600 dark:text-red-400 mt-0.5" size={20} />
          <div>
            <h3 className="font-semibold text-red-900 dark:text-red-300">
              {stats.overdueLoans.length} Overdue Payment{stats.overdueLoans.length > 1 ? 's' : ''}
            </h3>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">
              Please follow up on overdue accounts to improve collection rate
            </p>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Cash Flow */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Cash Flow</h2>
          {cashFlow.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cashFlow}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="lending" fill="#22c55e" name="Lending" />
                <Bar dataKey="borrowing" fill="#ef4444" name="Borrowing" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">No data available</p>
          )}
        </div>

        {/* Collection Rate */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Collection Rate</h2>
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-600">{collectionRate?.collectionRate || 0}%</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {formatCurrency(collectionRate?.totalRepaid || 0)} of {formatCurrency(collectionRate?.totalGiven || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions & Top Borrowers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {stats?.recentTransactions?.slice(0, 5).map((transaction) => (
              <div key={transaction._id} className="flex items-center justify-between py-3 border-b dark:border-gray-700 last:border-b-0">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {transaction.customerId?.name || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(transaction.paymentDate).toLocaleDateString()}
                  </p>
                </div>
                <p className={`font-semibold ${
                  transaction.transactionType === 'lending' ? 'text-success-600' : 'text-danger-600'
                }`}>
                  {transaction.transactionType === 'lending' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Borrowers */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Borrowers</h2>
          <div className="space-y-4">
            {topBorrowers?.slice(0, 5).map((borrower, index) => (
              <div key={borrower._id} className="flex items-center justify-between py-3 border-b dark:border-gray-700 last:border-b-0">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full font-semibold text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{borrower.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{borrower.count} transactions</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(borrower.totalAmount)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
