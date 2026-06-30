const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB error: ${error.message}`);
    console.error('Start MongoDB locally, or set MONGODB_URI in backend/.env (e.g. MongoDB Atlas).');
    process.exit(1);
  }
};

module.exports = connectDB;
