import Lending from '../models/Lending.js';
import Customer from '../models/Customer.js';
import ErrorHandler from '../utils/errorHandler.js';
import { calculateLendingOutstanding, updateLendingStatus } from '../utils/calculations.js';

// Create lending record
export const createLending = async (req, res, next) => {
  try {
    const {
      customerId,
      borrowerName,
      borrowerPhone,
      borrowerAddress,
      amountGiven,
      interestRate,
      interestType,
      dueDate,
      notes,
    } = req.body;

    if (!borrowerName || !borrowerPhone || !amountGiven || !dueDate) {
      return next(new ErrorHandler('Please provide all required fields', 400));
    }

    const lending = await Lending.create({
      userId: req.userId,
      customerId,
      borrowerName,
      borrowerPhone,
      borrowerAddress,
      amountGiven,
      interestRate: interestRate || 0,
      interestType: interestType || 'monthly',
      dueDate: new Date(dueDate),
      notes,
      pendingAmount: amountGiven,
    });

    // Update customer if exists
    if (customerId) {
      await Customer.findByIdAndUpdate(customerId, {
        $inc: { totalBorrowed: amountGiven, totalTransactions: 1 },
        lastTransactionDate: new Date(),
      });
    }

    res.status(201).json({
      success: true,
      message: 'Lending record created successfully',
      lending,
    });
  } catch (error) {
    next(error);
  }
};

// Get all lendings
export const getLendings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, customerId, startDate, endDate } = req.query;

    const query = { userId: req.userId };

    if (status) query.status = status;
    if (customerId) query.customerId = customerId;

    if (startDate || endDate) {
      query.dateGiven = {};
      if (startDate) query.dateGiven.$gte = new Date(startDate);
      if (endDate) query.dateGiven.$lte = new Date(endDate);
    }

    const lendings = await Lending.find(query)
      .populate('customerId', 'name phone email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ dateGiven: -1 });

    const total = await Lending.countDocuments(query);

    // Calculate pending amounts
    const summary = await Lending.aggregate([
      { $match: { userId: req.userId, status: 'active' } },
      {
        $group: {
          _id: null,
          totalGiven: { $sum: '$amountGiven' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalPending: { $sum: '$pendingAmount' },
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      lendings,
      summary: summary[0] || {},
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

// Get lending by ID
export const getLending = async (req, res, next) => {
  try {
    const { id } = req.params;

    const lending = await Lending.findOne({
      _id: id,
      userId: req.userId,
    }).populate('customerId', 'name phone email');

    if (!lending) {
      return next(new ErrorHandler('Lending record not found', 404));
    }

    res.status(200).json({
      success: true,
      lending,
    });
  } catch (error) {
    next(error);
  }
};

// Update lending record
export const updateLending = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { interestRate, interestType, dueDate, status, notes } = req.body;

    let lending = await Lending.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!lending) {
      return next(new ErrorHandler('Lending record not found', 404));
    }

    lending.interestRate = interestRate || lending.interestRate;
    lending.interestType = interestType || lending.interestType;
    lending.dueDate = dueDate ? new Date(dueDate) : lending.dueDate;
    lending.status = status || lending.status;
    lending.notes = notes || lending.notes;
    lending.updatedAt = new Date();

    await lending.save();

    res.status(200).json({
      success: true,
      message: 'Lending record updated successfully',
      lending,
    });
  } catch (error) {
    next(error);
  }
};

// Delete lending record
export const deleteLending = async (req, res, next) => {
  try {
    const { id } = req.params;

    const lending = await Lending.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!lending) {
      return next(new ErrorHandler('Lending record not found', 404));
    }

    // Update customer
    if (lending.customerId) {
      await Customer.findByIdAndUpdate(lending.customerId, {
        $inc: { totalBorrowed: -lending.amountGiven, totalTransactions: -1 },
      });
    }

    res.status(200).json({
      success: true,
      message: 'Lending record deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get overdue lendings
export const getOverdueLendings = async (req, res, next) => {
  try {
    const lendings = await Lending.find({
      userId: req.userId,
      status: 'overdue',
      dueDate: { $lt: new Date() },
    })
      .populate('customerId', 'name phone email')
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      lendings,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createLending,
  getLendings,
  getLending,
  updateLending,
  deleteLending,
  getOverdueLendings,
};
