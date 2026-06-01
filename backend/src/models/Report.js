import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  reportType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly', 'custom'],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  totalMoneyGiven: Number,
  totalMoneyReceived: Number,
  totalMoneyBorrowed: Number,
  totalMoneyRepaid: Number,
  pendingAmount: Number,
  interestEarned: Number,
  interestPaid: Number,
  totalTransactions: Number,
  overdueLendings: [{
    customerId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    daysOverdue: Number,
  }],
  topBorrowers: [{
    customerId: mongoose.Schema.Types.ObjectId,
    name: String,
    totalAmount: Number,
  }],
  topLenders: [{
    customerId: mongoose.Schema.Types.ObjectId,
    name: String,
    totalAmount: Number,
  }],
  monthlyData: [{
    month: String,
    given: Number,
    received: Number,
    borrowed: Number,
    repaid: Number,
    interest: Number,
  }],
  exportFormat: {
    type: String,
    enum: ['pdf', 'excel', 'csv'],
  },
  exportUrl: String,
  generatedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Index for fast queries
reportSchema.index({ userId: 1, startDate: -1 });

const Report = mongoose.model('Report', reportSchema);
export default Report;
