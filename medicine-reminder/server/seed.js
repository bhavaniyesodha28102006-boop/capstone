// Creates the test login and sample medicines for today. Run: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const User = require('./models/User');
const Medicine = require('./models/Medicine');

const EMAIL = 'demo@example.com';
const PASSWORD = 'Demo@123';

// Date and time in India (UTC+05:30), shifted by some minutes from now
function fromNow(minutes) {
  const iso = new Date(Date.now() + (330 + minutes) * 60000).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

async function seed() {
  await connectDB();

  let user = await User.findOne({ email: EMAIL });
  if (!user) {
    user = await User.create({ name: 'Demo User', email: EMAIL, password: await bcrypt.hash(PASSWORD, 10) });
  }
  await Medicine.deleteMany({ user: user._id });

  await Medicine.create([
    { medicineName: 'Sample Vitamin C', dosage: '1 tablet', notes: 'after food', ...fromNow(-120), user: user._id },
    { medicineName: 'Sample Syrup', dosage: '5 ml', ...fromNow(-5), user: user._id },
    { medicineName: 'Sample Calcium', dosage: '1 tablet', notes: 'with water', ...fromNow(90), user: user._id },
    { medicineName: 'Sample Iron', dosage: '1 capsule', status: 'Taken', ...fromNow(-240), user: user._id },
  ]);

  console.log(`Seeded. Test login: ${EMAIL} / ${PASSWORD}`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
