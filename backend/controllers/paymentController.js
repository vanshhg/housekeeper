const Lead = require('../models/Lead');
const Payment = require('../models/Payment');

exports.processPayment = async (req, res) => {
  try {
    const { leadId } = req.body;
    const lead = await Lead.findOne({
      _id: leadId,
      worker: req.user._id,
      status: 'payment_pending',
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found or payment not required.',
      });
    }

    const transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;

    await Payment.create({
      lead: lead._id,
      worker: req.user._id,
      amount: 99,
      transactionId,
      status: 'success',
    });

    lead.status = 'completed';
    lead.paymentStatus = 'paid';
    await lead.save();

    const populated = await Lead.findById(lead._id)
      .populate('client', 'fullName phone')
      .populate('worker', 'fullName phone');

    res.json({
      success: true,
      message: 'Payment of ₹99 successful. Lead completed.',
      data: { lead: populated, transactionId },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPaymentForLead = async (req, res) => {
  try {
    const lead = await Lead.findOne({
      _id: req.params.leadId,
      worker: req.user._id,
      status: 'payment_pending',
    });

    if (!lead) {
      return res.status(404).json({ success: false, message: 'No pending payment for this lead.' });
    }

    res.json({
      success: true,
      data: {
        leadId: lead._id,
        amount: 99,
        currency: 'INR',
        description: 'Lead acceptance fee',
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
