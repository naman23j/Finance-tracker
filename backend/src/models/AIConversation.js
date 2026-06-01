import mongoose from 'mongoose';

const aiConversationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: String,
  messages: [{
    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
  context: {
    customerId: mongoose.Schema.Types.ObjectId,
    lendingId: mongoose.Schema.Types.ObjectId,
    borrowingId: mongoose.Schema.Types.ObjectId,
  },
  topic: {
    type: String,
    enum: ['general', 'lending', 'borrowing', 'analytics', 'report'],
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
aiConversationSchema.index({ userId: 1, createdAt: -1 });

const AIConversation = mongoose.model('AIConversation', aiConversationSchema);
export default AIConversation;
