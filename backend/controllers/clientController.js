const User = require('../models/User');
const Lead = require('../models/Lead');

exports.getWorkers = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {
      role: 'worker',
      isVerified: true,
      isBlocked: false,
    };

    if (category && category !== 'All Services') {
      filter.$or = [
        { skills: category },
        { skills: 'All Services' },
      ];
    }

    const workers = await User.find(filter).select('-password').sort({ rating: -1 });
    res.json({ success: true, data: workers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.sendRequest = async (req, res) => {
  try {
    const { workerId, address } = req.body;
    const worker = await User.findOne({ _id: workerId, role: 'worker', isVerified: true, isBlocked: false });
    if (!worker) {
      return res.status(404).json({ success: false, message: 'Worker not found.' });
    }

    const existing = await Lead.findOne({
      client: req.user._id,
      worker: workerId,
      status: { $in: ['pending', 'payment_pending', 'accepted'] },
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already have an active request with this worker.' });
    }

    const lead = await Lead.create({
      client: req.user._id,
      worker: workerId,
      clientName: req.user.fullName,
      serviceCategory: req.user.categoryNeeded || 'All Services',
      address: address || req.user.address || '',
      phone: req.user.phone,
      status: 'pending',
    });

    const populated = await Lead.findById(lead._id).populate('worker', 'fullName phone skills rating availability');

    res.status(201).json({ success: true, message: 'Request sent successfully.', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const leads = await Lead.find({ client: req.user._id })
      .populate('worker', 'fullName phone skills rating availability profileImage')
      .sort({ createdAt: -1 });

    const pending = leads.filter((l) => ['pending', 'payment_pending'].includes(l.status));
    const accepted = leads.filter((l) => ['accepted', 'completed'].includes(l.status));

    res.json({ success: true, data: { all: leads, pending, accepted } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, phone, address, password, currentPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    if (phone && phone !== user.phone) {
      const exists = await User.findOne({ phone });
      if (exists) {
        return res.status(400).json({ success: false, message: 'Phone already in use.' });
      }
      user.phone = phone;
    }

    if (fullName) user.fullName = fullName;
    if (address !== undefined) user.address = address;

    if (password) {
      if (!currentPassword) {
        return res.status(400).json({ success: false, message: 'Current password required.' });
      }
      const match = await user.comparePassword(currentPassword);
      if (!match) {
        return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
      }
      user.password = password;
    }

    await user.save();
    res.json({ success: true, message: 'Profile updated.', data: user.toPublicJSON() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
