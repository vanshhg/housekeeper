const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  getDashboard,
  updateProfile,
  acceptLead,
  rejectLead,
} = require('../controllers/workerController');

const router = express.Router();

router.use(protect, authorize('worker'));

router.get('/dashboard', getDashboard);
router.put('/profile', updateProfile);
router.put('/leads/:id/accept', acceptLead);
router.put('/leads/:id/reject', rejectLead);

module.exports = router;
