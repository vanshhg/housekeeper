const User = require('../models/User');
const Lead = require('../models/Lead');
const Payment = require('../models/Payment');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalWorkers, totalClients, leads, payments] = await Promise.all([
      User.countDocuments({ role: 'worker' }),
      User.countDocuments({ role: 'client' }),
      Lead.find(),
      Payment.find({ status: 'success' }),
    ]);

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const acceptedRequests = leads.filter((l) =>
      ['accepted', 'payment_pending', 'completed'].includes(l.status)
    ).length;
    const rejectedRequests = leads.filter((l) => l.status === 'rejected').length;
    const pendingLeads = leads.filter((l) => l.status === 'pending').length;
    const completedLeads = leads.filter((l) => l.status === 'completed').length;

    res.json({
      success: true,
      data: {
        totalWorkers,
        totalClients,
        totalLeads: leads.length,
        totalRevenue,
        acceptedRequests,
        rejectedRequests,
        pendingLeads,
        completedLeads,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWorkers = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = { role: 'worker' };
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }
    const workers = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: workers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWorkerById = async (req, res) => {
  try {
    const worker = await User.findOne({ _id: req.params.id, role: 'worker' }).select('-password');
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found.' });
    const leads = await Lead.find({ worker: worker._id }).populate('client', 'fullName phone');
    res.json({ success: true, data: { worker, leads } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleBlockWorker = async (req, res) => {
  try {
    const worker = await User.findOne({ _id: req.params.id, role: 'worker' });
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found.' });
    worker.isBlocked = !worker.isBlocked;
    await worker.save();
    res.json({
      success: true,
      message: worker.isBlocked ? 'Worker blocked.' : 'Worker unblocked.',
      data: worker.toPublicJSON(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteWorker = async (req, res) => {
  try {
    const worker = await User.findOneAndDelete({ _id: req.params.id, role: 'worker' });
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found.' });
    await Lead.deleteMany({ worker: worker._id });
    res.json({ success: true, message: 'Worker deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getClients = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = { role: 'client' };
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }
    const clients = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: clients });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getClientById = async (req, res) => {
  try {
    const client = await User.findOne({ _id: req.params.id, role: 'client' }).select('-password');
    if (!client) return res.status(404).json({ success: false, message: 'Client not found.' });
    const leads = await Lead.find({ client: client._id }).populate('worker', 'fullName phone');
    res.json({ success: true, data: { client, leads } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    const client = await User.findOneAndDelete({ _id: req.params.id, role: 'client' });
    if (!client) return res.status(404).json({ success: false, message: 'Client not found.' });
    await Lead.deleteMany({ client: client._id });
    res.json({ success: true, message: 'Client deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const leads = await Lead.find(filter)
      .populate('client', 'fullName phone categoryNeeded')
      .populate('worker', 'fullName phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRevenue = async (req, res) => {
  try {
    const payments = await Payment.find({ status: 'success' })
      .populate('worker', 'fullName phone')
      .populate('lead')
      .sort({ createdAt: -1 });

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    res.json({
      success: true,
      data: { totalRevenue, payments, workerPayments: payments.length },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
