const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount_minutes: { type: Number, required: true },
  transaction_type: {
    type: String,
    enum: ['EARN', 'SERVE', 'SYSTEM'],
    default: 'SYSTEM'
  },
  related_listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ServiceListing',
    default: null
  },
  description: { type: String, default: "" },
  metadata: { type: Object, default: {} }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
