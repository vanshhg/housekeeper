require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const email = process.env.ADMIN_EMAIL || 'admin@housekeeper.com';
    const phone = process.env.ADMIN_PHONE || '9999999999';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';

    const exists = await User.findOne({ role: 'admin' });
    if (exists) {
      console.log('Admin already exists:', exists.email || exists.phone);
      process.exit(0);
    }

    await User.create({
      role: 'admin',
      fullName: 'System Admin',
      phone,
      email,
      password,
      isVerified: true,
    });

    console.log('Admin seeded successfully');
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Password:', password);
    process.exit(0);
  } catch (error) {
    console.error(error.message || error);
    if (error.message?.includes('ECONNREFUSED')) {
      console.error('MongoDB is not running. Start it, then run: npm run seed');
    }
    process.exit(1);
  }
};

seedAdmin();
