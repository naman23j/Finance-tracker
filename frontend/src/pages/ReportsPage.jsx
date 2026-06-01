import { useState } from 'react'
import { FileText, Download } from 'lucide-react'

function ReportsPage() {
  const [reportType, setReportType] = useState('monthly')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Generate financial reports</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download size={20} />
          Export Report
        </button>
      </div>

      {/* Report Type Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {['daily', 'weekly', 'monthly', 'yearly'].map((type) => (
          <button
            key={type}
            onClick={() => setReportType(type)}
            className={`card text-center py-6 cursor-pointer transition-all ${
              reportType === type
                ? 'border-2 border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                : 'hover:shadow-lg'
            }`}
          >
            <FileText className="mx-auto mb-3 text-primary-600" size={28} />
            <h3 className="font-semibold text-gray-900 dark:text-white capitalize">{type} Report</h3>
          </button>
        ))}
      </div>

      {/* Report Preview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Report Preview</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Total Money Given</span>
            <span className="font-semibold text-gray-900 dark:text-white">₹0</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Total Money Received</span>
            <span className="font-semibold text-gray-900 dark:text-white">₹0</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Pending Amount</span>
            <span className="font-semibold text-gray-900 dark:text-white">₹0</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-gray-600 dark:text-gray-400">Interest Earned</span>
            <span className="font-semibold text-gray-900 dark:text-white">₹0</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportsPage
