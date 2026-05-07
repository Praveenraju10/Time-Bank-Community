const mongoose = require('mongoose');

const timeWalletSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  balance_minutes: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('TimeWallet', timeWalletSchema);
