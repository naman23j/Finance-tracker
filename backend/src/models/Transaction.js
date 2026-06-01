import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    unique: true,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
  },
  lendingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lending',
  },
  borrowingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Borrowing',
  },
  amount: {
    type: Number,
    required: [true, 'Please provide amount'],
    min: 0,
  },
  transactionType: {
    type: String,
    enum: ['lending', 'borrowing', 'expense', 'income'],
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'upi', 'bank_transfer', 'cheque', 'online'],
    default: 'cash',
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'completed',
  },
  remarks: String,
  description: String,
  receiptUrl: String,
  paymentDate: {
    type: Date,
    default: Date.now,
  },
  principal: Number,
  interest: Number,
  penalty: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Index for fast queries
transactionSchema.index({ userId: 1, paymentDate: -1 });
transactionSchema.index({ customerId: 1 });
transactionSchema.index({ transactionId: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;
