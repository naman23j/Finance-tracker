import Lending from '../models/Lending.js';
import Borrowing from '../models/Borrowing.js';
import Transaction from '../models/Transaction.js';
import Customer from '../models/Customer.js';
import ErrorHandler from '../utils/errorHandler.js';
import mongoose from 'mongoose';

// Get dashboard statistics
export const getDashboardStats = async (req, res, next) => {
  try {
    console.log('Dashboard stats request - userId:', req.userId);
    const userId = new mongoose.Types.ObjectId(req.userId);
    
    // Total money given
    const lendingStats = await Lending.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalGiven: { $sum: '$amountGiven' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalPending: { $sum: '$pendingAmount' },
          activeCount: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] },
          },
          overdueCount: {
            $sum: { $cond: [{ $eq: ['$status', 'overdue'] }, 1, 0] },
          },
        },
      },
    ]);

    // Total money borrowed
    const borrowingStats = await Borrowing.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalBorrowed: { $sum: '$amountBorrowed' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalRemaining: { $sum: '$remainingBalance' },
          activeCount: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] },
          },
          overdueCount: {
            $sum: { $cond: [{ $eq: ['$status', 'overdue'] }, 1, 0] },
          },
        },
      },
    ]);

    // Total customers
    const totalCustomers = await Customer.countDocuments({ userId: req.userId });

    // Recent transactions
    const recentTransactions = await Transaction.find({ userId: req.userId })
      .populate('customerId', 'name phone')
      .sort({ paymentDate: -1 })
      .limit(10);

    // Overdue lendings
    const overdueLoans = await Lending.find({
      userId: req.userId,
      status: 'overdue',
      dueDate: { $lt: new Date() },
    })
      .populate('customerId', 'name phone email')
      .sort({ dueDate: 1 });

    const stats = {
      lending: lendingStats[0] || {
        totalGiven: 0,
        totalRepaid: 0,
        totalPending: 0,
        activeCount: 0,
        overdueCount: 0,
      },
      borrowing: borrowingStats[0] || {
        totalBorrowed: 0,
        totalRepaid: 0,
        totalRemaining: 0,
        activeCount: 0,
        overdueCount: 0,
      },
      totalCustomers,
      recentTransactions,
      overdueLoans,
    };

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// Get monthly cash flow
export const getMonthlyCashFlow = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);
    const cashFlow = await Transaction.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m', date: '$paymentDate' },
          },
          lending: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'lending'] }, '$amount', 0],
            },
          },
          borrowing: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'borrowing'] }, '$amount', 0],
            },
          },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 12 },
    ]);

    res.status(200).json({
      success: true,
      cashFlow,
    });
  } catch (error) {
    next(error);
  }
};

// Get interest income
export const getInterestIncome = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);
    const interestData = await Lending.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalInterest: { $sum: '$interestEarned' },
          activeInterest: {
            $sum: {
              $cond: [{ $eq: ['$status', 'active'] }, '$outstandingInterest', 0],
            },
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      interest: interestData[0] || { totalInterest: 0, activeInterest: 0 },
    });
  } catch (error) {
    next(error);
  }
};

// Get collection rate
export const getCollectionRate = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);
    const totalLent = await Lending.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalGiven: { $sum: '$amountGiven' },
          totalRepaid: { $sum: '$amountRepaid' },
        },
      },
    ]);

    const data = totalLent[0] || { totalGiven: 0, totalRepaid: 0 };
    const collectionRate =
      data.totalGiven > 0
        ? ((data.totalRepaid / data.totalGiven) * 100).toFixed(2)
        : 0;

    res.status(200).json({
      success: true,
      collectionRate,
      totalGiven: data.totalGiven,
      totalRepaid: data.totalRepaid,
    });
  } catch (error) {
    next(error);
  }
};

// Get top borrowers
export const getTopBorrowers = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);
    const topBorrowers = await Lending.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$customerId',
          name: { $first: '$borrowerName' },
          totalAmount: { $sum: '$amountGiven' },
          count: { $sum: 1 },
        },
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'customers',
          localField: '_id',
          foreignField: '_id',
          as: 'customerDetails',
        },
      },
    ]);

    res.status(200).json({
      success: true,
      topBorrowers,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getDashboardStats,
  getMonthlyCashFlow,
  getInterestIncome,
  getCollectionRate,
  getTopBorrowers,
};
