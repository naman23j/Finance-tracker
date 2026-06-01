import mongoose from 'mongoose';

const borrowingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
  },
  lenderName: {
    type: String,
    required: [true, 'Please provide lender name'],
    trim: true,
  },
  lenderPhone: {
    type: String,
    required: true,
  },
  lenderAddress: String,
  amountBorrowed: {
    type: Number,
    required: [true, 'Please provide amount borrowed'],
    min: 0,
  },
  borrowDate: {
    type: Date,
    required: [true, 'Please provide borrow date'],
    default: Date.now,
  },
  interestRate: {
    type: Number,
    min: 0,
    default: 0,
  },
  interestType: {
    type: String,
    enum: ['simple', 'compound', 'daily', 'monthly', 'yearly'],
    default: 'monthly',
  },
  dueDate: {
    type: Date,
    required: [true, 'Please provide due date'],
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'overdue'],
    default: 'active',
  },
  notes: String,
  documents: [{
    name: String,
    url: String,
    uploadedAt: Date,
  }],
  amountRepaid: {
    type: Number,
    default: 0,
  },
  remainingBalance: {
    type: Number,
    required: true,
  },
  outstandingInterest: {
    type: Number,
    default: 0,
  },
  totalPayable: {
    type: Number,
    required: true,
  },
  lastPaymentDate: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Index for fast queries
borrowingSchema.index({ userId: 1, status: 1 });
borrowingSchema.index({ userId: 1, dueDate: 1 });

const Borrowing = mongoose.model('Borrowing', borrowingSchema);
export default Borrowing;
