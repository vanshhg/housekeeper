const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const { processPayment, getPaymentForLead } = require('../controllers/paymentController');

const router = express.Router();

router.use(protect, authorize('worker'));

router.get('/lead/:leadId', getPaymentForLead);
router.post('/process', processPayment);

module.exports = router;
