import Transaction from '../models/Transaction.js';
import Lending from '../models/Lending.js';
import Borrowing from '../models/Borrowing.js';
import ErrorHandler from '../utils/errorHandler.js';
import { generateTransactionId } from '../utils/helpers.js';

// Create transaction
export const createTransaction = async (req, res, next) => {
  try {
    const {
      customerId,
      lendingId,
      borrowingId,
      amount,
      transactionType,
      paymentMethod,
      remarks,
      principal,
      interest,
      penalty,
    } = req.body;

    if (!amount || !transactionType) {
      return next(new ErrorHandler('Please provide amount and transaction type', 400));
    }

    const transactionId = generateTransactionId();

    const transaction = await Transaction.create({
      transactionId,
      userId: req.userId,
      customerId,
      lendingId,
      borrowingId,
      amount,
      transactionType,
      paymentMethod: paymentMethod || 'cash',
      remarks,
      principal,
      interest,
      penalty,
      status: 'completed',
    });

    // Update lending record if applicable
    if (lendingId) {
      const lending = await Lending.findById(lendingId);
      if (lending) {
        lending.amountRepaid += amount;
        lending.pendingAmount -= amount;
        lending.lastPaymentDate = new Date();
        if (lending.pendingAmount <= 0) {
          lending.status = 'completed';
        }
        await lending.save();
      }
    }

    // Update borrowing record if applicable
    if (borrowingId) {
      const borrowing = await Borrowing.findById(borrowingId);
      if (borrowing) {
        borrowing.amountRepaid += amount;
        borrowing.remainingBalance -= amount;
        borrowing.lastPaymentDate = new Date();
        if (borrowing.remainingBalance <= 0) {
          borrowing.status = 'completed';
        }
        await borrowing.save();
      }
    }

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Get all transactions
export const getTransactions = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, type, method, status, startDate, endDate } = req.query;

    const query = { userId: req.userId };

    if (type) query.transactionType = type;
    if (method) query.paymentMethod = method;
    if (status) query.status = status;

    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) query.paymentDate.$gte = new Date(startDate);
      if (endDate) query.paymentDate.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(query)
      .populate('customerId', 'name phone email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ paymentDate: -1 });

    const total = await Transaction.countDocuments(query);

    const summary = await Transaction.aggregate([
      { $match: { userId: req.userId } },
      {
        $group: {
          _id: '$transactionType',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      transactions,
      summary,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get transaction by ID
export const getTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findOne({
      _id: id,
      userId: req.userId,
    })
      .populate('customerId')
      .populate('lendingId')
      .populate('borrowingId');

    if (!transaction) {
      return next(new ErrorHandler('Transaction not found', 404));
    }

    res.status(200).json({
      success: true,
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Get monthly transactions
export const getMonthlyTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.aggregate([
      {
        $match: { userId: req.userId },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m', date: '$paymentDate' },
          },
          totalLending: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'lending'] }, '$amount', 0],
            },
          },
          totalBorrowing: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'borrowing'] }, '$amount', 0],
            },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      success: true,
      transactions,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createTransaction,
  getTransactions,
  getTransaction,
  getMonthlyTransactions,
};
