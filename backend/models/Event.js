const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  appId: { type: mongoose.Schema.Types.ObjectId, ref: 'App', required: true },
  eventType: { type: String, required: true },
  url: String,
  referrer: String,
  device: String,
  ipAddress: String,
  userId: String,
  timestamp: { type: Date, required: true },
  metadata: { type: Object, default: {} }
}, { timestamps: true });

eventSchema.index({ appId: 1, eventType: 1, timestamp: -1 });

module.exports = mongoose.model('Event', eventSchema);
