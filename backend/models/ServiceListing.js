const mongoose = require('mongoose');

const serviceListingSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  
  // The skill the owner is teaching
  offering_skill: { type: String, required: true },
  
  // The skill the owner wants to learn in return
  requesting_skill: { type: String, required: true },
  
  duration_minutes: { type: Number, default: 60 },
  
  // New Status field
  status: { 
    type: String, 
    enum: ['open', 'requested', 'accepted', 'completed'], 
    default: 'open' 
  },
  
  // The user who requests the barter
  requested_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  // The user whose request was approved
  accepted_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  is_active: { type: Boolean, default: true },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('ServiceListing', serviceListingSchema);
