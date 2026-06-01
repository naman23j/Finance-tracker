import Borrowing from '../models/Borrowing.js';
import ErrorHandler from '../utils/errorHandler.js';

// Create borrowing record
export const createBorrowing = async (req, res, next) => {
  try {
    const {
      lenderName,
      lenderPhone,
      lenderAddress,
      amountBorrowed,
      interestRate,
      interestType,
      dueDate,
      notes,
    } = req.body;

    if (!lenderName || !lenderPhone || !amountBorrowed || !dueDate) {
      return next(new ErrorHandler('Please provide all required fields', 400));
    }

    const borrowing = await Borrowing.create({
      userId: req.userId,
      lenderName,
      lenderPhone,
      lenderAddress,
      amountBorrowed,
      interestRate: interestRate || 0,
      interestType: interestType || 'monthly',
      dueDate: new Date(dueDate),
      notes,
      remainingBalance: amountBorrowed,
      totalPayable: amountBorrowed + (amountBorrowed * (interestRate || 0) / 100),
    });

    res.status(201).json({
      success: true,
      message: 'Borrowing record created successfully',
      borrowing,
    });
  } catch (error) {
    next(error);
  }
};

// Get all borrowing records
export const getBorrowings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, startDate, endDate } = req.query;

    const query = { userId: req.userId };

    if (status) query.status = status;

    if (startDate || endDate) {
      query.borrowDate = {};
      if (startDate) query.borrowDate.$gte = new Date(startDate);
      if (endDate) query.borrowDate.$lte = new Date(endDate);
    }

    const borrowings = await Borrowing.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ borrowDate: -1 });

    const total = await Borrowing.countDocuments(query);

    const summary = await Borrowing.aggregate([
      { $match: { userId: req.userId, status: 'active' } },
      {
        $group: {
          _id: null,
          totalBorrowed: { $sum: '$amountBorrowed' },
          totalRepaid: { $sum: '$amountRepaid' },
          totalRemaining: { $sum: '$remainingBalance' },
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      borrowings,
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

// Get borrowing by ID
export const getBorrowing = async (req, res, next) => {
  try {
    const { id } = req.params;

    const borrowing = await Borrowing.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!borrowing) {
      return next(new ErrorHandler('Borrowing record not found', 404));
    }

    res.status(200).json({
      success: true,
      borrowing,
    });
  } catch (error) {
    next(error);
  }
};

// Update borrowing record
export const updateBorrowing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { interestRate, interestType, dueDate, status, notes } = req.body;

    let borrowing = await Borrowing.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!borrowing) {
      return next(new ErrorHandler('Borrowing record not found', 404));
    }

    borrowing.interestRate = interestRate || borrowing.interestRate;
    borrowing.interestType = interestType || borrowing.interestType;
    borrowing.dueDate = dueDate ? new Date(dueDate) : borrowing.dueDate;
    borrowing.status = status || borrowing.status;
    borrowing.notes = notes || borrowing.notes;
    borrowing.updatedAt = new Date();

    await borrowing.save();

    res.status(200).json({
      success: true,
      message: 'Borrowing record updated successfully',
      borrowing,
    });
  } catch (error) {
    next(error);
  }
};

// Delete borrowing record
export const deleteBorrowing = async (req, res, next) => {
  try {
    const { id } = req.params;

    const borrowing = await Borrowing.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!borrowing) {
      return next(new ErrorHandler('Borrowing record not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Borrowing record deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createBorrowing,
  getBorrowings,
  getBorrowing,
  updateBorrowing,
  deleteBorrowing,
};
