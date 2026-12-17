const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    medicineName: { type: String, required: [true, 'Medicine name is required'], trim: true },
    dosage: { type: String, required: [true, 'Dosage is required'], trim: true },
    date: { type: Date, required: [true, 'Date is required'] },
    // Mongoose has no Time type, so time is saved as a 24-hour "HH:MM" string
    time: {
      type: String,
      required: [true, 'Time is required'],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be in HH:MM format'],
    },
    notes: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['Pending', 'Taken'], default: 'Pending' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);
