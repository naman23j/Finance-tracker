import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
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
  reminderType: {
    type: String,
    enum: ['before_due', 'on_due', 'after_due', 'custom'],
    required: true,
  },
  reminderMethods: [{
    type: String,
    enum: ['whatsapp', 'sms', 'email', 'notification'],
  }],
  status: {
    type: String,
    enum: ['pending', 'sent', 'failed'],
    default: 'pending',
  },
  message: String,
  scheduledDate: {
    type: Date,
    required: true,
  },
  sentDate: Date,
  dueAmount: Number,
  customerPhone: String,
  customerEmail: String,
  attemptCount: {
    type: Number,
    default: 0,
  },
  maxAttempts: {
    type: Number,
    default: 3,
  },
  failureReason: String,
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
reminderSchema.index({ userId: 1, status: 1 });
reminderSchema.index({ scheduledDate: 1 });

const Reminder = mongoose.model('Reminder', reminderSchema);
export default Reminder;
