import Report from '../models/Report.js'
import Lending from '../models/Lending.js'
import Borrowing from '../models/Borrowing.js'
import Transaction from '../models/Transaction.js'
import ErrorHandler from '../utils/errorHandler.js'

// Generate report
export const generateReport = async (req, res, next) => {
  try {
    const { reportType, startDate, endDate } = req.body

    if (!reportType || !startDate || !endDate) {
      return next(new ErrorHandler('Please provide all required fields', 400))
    }

    const start = new Date(startDate)
    const end = new Date(endDate)

    // Get lending data
    const lendingData = await Lending.aggregate([
      {
        $match: {
          userId: req.userId,
          dateGiven: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: null,
          totalGiven: { $sum: '$amountGiven' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalPending: { $sum: '$pendingAmount' },
          totalInterest: { $sum: '$interestEarned' },
        },
      },
    ])

    // Get borrowing data
    const borrowingData = await Borrowing.aggregate([
      {
        $match: {
          userId: req.userId,
          borrowDate: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: null,
          totalBorrowed: { $sum: '$amountBorrowed' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalRemaining: { $sum: '$remainingBalance' },
        },
      },
    ])

    // Get overdue lendings
    const overdueLoans = await Lending.find({
      userId: req.userId,
      dueDate: { $lt: new Date() },
      status: 'overdue',
    })

    // Get top borrowers
    const topBorrowers = await Lending.aggregate([
      { $match: { userId: req.userId } },
      {
        $group: {
          _id: '$customerId',
          name: { $first: '$borrowerName' },
          totalAmount: { $sum: '$amountGiven' },
        },
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 5 },
    ])

    // Create report object
    const report = await Report.create({
      userId: req.userId,
      reportType,
      startDate: start,
      endDate: end,
      totalMoneyGiven: lendingData[0]?.totalGiven || 0,
      totalMoneyReceived: lendingData[0]?.totalRepaid || 0,
      totalMoneyBorrowed: borrowingData[0]?.totalBorrowed || 0,
      totalMoneyRepaid: borrowingData[0]?.totalRepaid || 0,
      pendingAmount: lendingData[0]?.totalPending || 0,
      interestEarned: lendingData[0]?.totalInterest || 0,
      overdueLendings: overdueLoans,
      topBorrowers,
    })

    res.status(201).json({
      success: true,
      message: 'Report generated successfully',
      report,
    })
  } catch (error) {
    next(error)
  }
}

// Get all reports
export const getReports = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query

    const reports = await Report.find({ userId: req.userId })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })

    const total = await Report.countDocuments({ userId: req.userId })

    res.status(200).json({
      success: true,
      reports,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
}

// Get report by ID
export const getReport = async (req, res, next) => {
  try {
    const { id } = req.params

    const report = await Report.findOne({
      _id: id,
      userId: req.userId,
    })

    if (!report) {
      return next(new ErrorHandler('Report not found', 404))
    }

    res.status(200).json({
      success: true,
      report,
    })
  } catch (error) {
    next(error)
  }
}

// Delete report
export const deleteReport = async (req, res, next) => {
  try {
    const { id } = req.params

    const report = await Report.findOneAndDelete({
      _id: id,
      userId: req.userId,
    })

    if (!report) {
      return next(new ErrorHandler('Report not found', 404))
    }

    res.status(200).json({
      success: true,
      message: 'Report deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}

export default {
  generateReport,
  getReports,
  getReport,
  deleteReport,
}
