const User = require('../models/User');
const Lead = require('../models/Lead');

exports.getDashboard = async (req, res) => {
  try {
    const leads = await Lead.find({ worker: req.user._id })
      .populate('client', 'fullName phone')
      .sort({ createdAt: -1 });

    const stats = {
      pending: leads.filter((l) => l.status === 'pending').length,
      accepted: leads.filter((l) => ['accepted', 'payment_pending', 'completed'].includes(l.status)).length,
      rejected: leads.filter((l) => l.status === 'rejected').length,
    };

    res.json({ success: true, data: { leads, stats } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, phone, gender, skills, profileImage, password, currentPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    if (phone && phone !== user.phone) {
      const exists = await User.findOne({ phone });
      if (exists) {
        return res.status(400).json({ success: false, message: 'Phone already in use.' });
      }
      user.phone = phone;
    }

    if (fullName) user.fullName = fullName;
    if (gender) user.gender = gender;
    if (skills) user.skills = Array.isArray(skills) ? skills : skills.split(',').map((s) => s.trim());
    if (profileImage !== undefined) user.profileImage = profileImage;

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

exports.acceptLead = async (req, res) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, worker: req.user._id });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });
    if (lead.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Lead is not pending.' });
    }

    lead.status = 'payment_pending';
    await lead.save();

    const populated = await Lead.findById(lead._id).populate('client', 'fullName phone');

    res.json({
      success: true,
      message: 'Lead accepted. Please complete payment of ₹99.',
      data: populated,
      requiresPayment: true,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.rejectLead = async (req, res) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, worker: req.user._id });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });

    lead.status = 'rejected';
    await lead.save();

    res.json({ success: true, message: 'Lead rejected.', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
