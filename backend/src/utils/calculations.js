import Lending from '../models/Lending.js';
import Borrowing from '../models/Borrowing.js';
import Transaction from '../models/Transaction.js';

export const calculateLendingOutstanding = async (lendingId) => {
  const lending = await Lending.findById(lendingId);
  if (!lending) return 0;

  const totalRepaid = await Transaction.aggregate([
    {
      $match: {
        lendingId,
        status: 'completed',
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$amount' },
      },
    },
  ]);

  return lending.amountGiven - (totalRepaid[0]?.total || 0);
};

export const calculateBorrowingBalance = async (borrowingId) => {
  const borrowing = await Borrowing.findById(borrowingId);
  if (!borrowing) return 0;

  const totalRepaid = await Transaction.aggregate([
    {
      $match: {
        borrowingId,
        status: 'completed',
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$amount' },
      },
    },
  ]);

  return borrowing.amountBorrowed - (totalRepaid[0]?.total || 0);
};

export const updateLendingStatus = async (lendingId) => {
  const outstanding = await calculateLendingOutstanding(lendingId);
  const lending = await Lending.findById(lendingId);

  if (outstanding === 0) {
    lending.status = 'completed';
  } else if (new Date() > lending.dueDate) {
    lending.status = 'overdue';
  } else {
    lending.status = 'active';
  }

  await lending.save();
};

export const updateBorrowingStatus = async (borrowingId) => {
  const balance = await calculateBorrowingBalance(borrowingId);
  const borrowing = await Borrowing.findById(borrowingId);

  if (balance === 0) {
    borrowing.status = 'completed';
  } else if (new Date() > borrowing.dueDate) {
    borrowing.status = 'overdue';
  } else {
    borrowing.status = 'active';
  }

  await borrowing.save();
};

export default {
  calculateLendingOutstanding,
  calculateBorrowingBalance,
  updateLendingStatus,
  updateBorrowingStatus,
};
