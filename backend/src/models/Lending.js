import mongoose from 'mongoose';

const lendingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
  },
  borrowerName: {
    type: String,
    required: [true, 'Please provide borrower name'],
    trim: true,
  },
  borrowerPhone: {
    type: String,
    required: true,
  },
  borrowerAddress: String,
  amountGiven: {
    type: Number,
    required: [true, 'Please provide amount given'],
    min: 0,
  },
  dateGiven: {
    type: Date,
    required: [true, 'Please provide date given'],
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
    enum: ['active', 'completed', 'overdue', 'defaulted'],
    default: 'active',
  },
  notes: String,
  borrowerPhoto: String,
  documents: [{
    name: String,
    url: String,
    uploadedAt: Date,
  }],
  amountRepaid: {
    type: Number,
    default: 0,
  },
  interestEarned: {
    type: Number,
    default: 0,
  },
  pendingAmount: {
    type: Number,
    required: true,
  },
  outstandingInterest: {
    type: Number,
    default: 0,
  },
  penaltyAmount: {
    type: Number,
    default: 0,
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
lendingSchema.index({ userId: 1, status: 1 });
lendingSchema.index({ userId: 1, dueDate: 1 });
lendingSchema.index({ customerId: 1 });

const Lending = mongoose.model('Lending', lendingSchema);
export default Lending;
