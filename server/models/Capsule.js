const mongoose = require('mongoose');

const CapsuleSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  openAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  public: { type: Boolean, default: false }, // true = visible to all after openAt
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // for secret/random capsules
  type: { type: String, enum: ['normal', 'challenge', 'roulette', 'secret'], default: 'normal' },
  isMysterySender: { type: Boolean, default: false }, // true = sender hidden until open
  // For future: attachments, location, etc.
});

module.exports = mongoose.model('Capsule', CapsuleSchema);
