const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  getDashboardStats,
  getWorkers,
  getWorkerById,
  toggleBlockWorker,
  deleteWorker,
  getClients,
  getClientById,
  deleteClient,
  getLeads,
  getRevenue,
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/workers', getWorkers);
router.get('/workers/:id', getWorkerById);
router.put('/workers/:id/toggle-block', toggleBlockWorker);
router.delete('/workers/:id', deleteWorker);
router.get('/clients', getClients);
router.get('/clients/:id', getClientById);
router.delete('/clients/:id', deleteClient);
router.get('/leads', getLeads);
router.get('/revenue', getRevenue);

module.exports = router;
