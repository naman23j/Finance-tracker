import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide customer name'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please provide phone number'],
    match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number'],
  },
  email: {
    type: String,
    lowercase: true,
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' },
  },
  aadharNumber: String,
  panNumber: String,
  profilePicture: String,
  notes: String,
  tags: [String],
  riskScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },
  totalBorrowed: {
    type: Number,
    default: 0,
  },
  totalRepaid: {
    type: Number,
    default: 0,
  },
  outstandingBalance: {
    type: Number,
    default: 0,
  },
  totalTransactions: {
    type: Number,
    default: 0,
  },
  defaultPayments: {
    type: Number,
    default: 0,
  },
  lastTransactionDate: Date,
  isActive: {
    type: Boolean,
    default: true,
  },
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
customerSchema.index({ userId: 1, phone: 1 });
customerSchema.index({ userId: 1, name: 'text' });

const Customer = mongoose.model('Customer', customerSchema);
export default Customer;
