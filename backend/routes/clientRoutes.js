const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  getWorkers,
  sendRequest,
  getRequests,
  updateProfile,
} = require('../controllers/clientController');

const router = express.Router();

router.use(protect, authorize('client'));

router.get('/workers', getWorkers);
router.post('/requests', sendRequest);
router.get('/requests', getRequests);
router.put('/profile', updateProfile);

module.exports = router;
