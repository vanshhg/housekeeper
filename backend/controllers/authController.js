const User = require('../models/User');
const { SERVICE_CATEGORIES } = require('../models/User');
const generateToken = require('../utils/generateToken');
const { sendOtp, verifyOtp } = require('../utils/otp');

exports.registerWorker = async (req, res) => {
  try {
    const { fullName, phone, gender, age, dateOfBirth, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    const exists = await User.findOne({ phone });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Phone number already registered.' });
    }

    const user = await User.create({
      role: 'worker',
      fullName,
      phone,
      gender,
      age,
      dateOfBirth,
      password,
      skills: ['All Services'],
      isVerified: false,
    });

    await sendOtp(phone, 'registration');

    res.status(201).json({
      success: true,
      message: 'Worker registered. Please verify OTP.',
      data: { userId: user._id, phone: user.phone },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.registerClient = async (req, res) => {
  try {
    const { fullName, phone, password, confirmPassword, categoryNeeded } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    if (!SERVICE_CATEGORIES.includes(categoryNeeded)) {
      return res.status(400).json({ success: false, message: 'Invalid service category.' });
    }

    const exists = await User.findOne({ phone });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Phone number already registered.' });
    }

    const user = await User.create({
      role: 'client',
      fullName,
      phone,
      password,
      categoryNeeded,
      isVerified: true,
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'Client registered successfully.',
      data: { user: user.toPublicJSON(), token },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { phone, password, email } = req.body;

    let user;
    if (email) {
      user = await User.findOne({ email, role: 'admin' }).select('+password');
    } else {
      user = await User.findOne({ phone }).select('+password');
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (user.isBlocked) {
      return res.status(403).json({ success: false, message: 'Account is blocked.' });
    }

    const match = await user.comparePassword(password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (user.role === 'worker' && !user.isVerified) {
      await sendOtp(user.phone, 'registration');
      return res.status(403).json({
        success: false,
        message: 'Please verify your phone with OTP first.',
        requiresOtp: true,
        phone: user.phone,
      });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: 'Login successful.',
      data: { user: user.toPublicJSON(), token },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    const user = await User.findOne({ phone, role: 'worker' });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Worker not found.' });
    }
    await sendOtp(phone, 'registration');
    res.json({ success: true, message: 'OTP sent successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const result = await verifyOtp(phone, otp, 'registration');
    if (!result.valid) {
      return res.status(400).json({ success: false, message: result.message });
    }

    const user = await User.findOneAndUpdate(
      { phone, role: 'worker' },
      { isVerified: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'Worker not found.' });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: result.message,
      data: { user: user.toPublicJSON(), token },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCategories = (req, res) => {
  res.json({ success: true, data: SERVICE_CATEGORIES });
};

exports.getMe = async (req, res) => {
  res.json({ success: true, data: req.user.toPublicJSON() });
};
