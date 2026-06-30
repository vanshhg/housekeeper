const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const {
  registerWorker,
  registerClient,
  login,
  sendOtp,
  verifyOtp,
  getCategories,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/categories', getCategories);

router.post(
  '/worker/register',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Valid gender required'),
    body('age').isInt({ min: 18, max: 70 }).withMessage('Age must be 18-70'),
    body('dateOfBirth').notEmpty().withMessage('Date of birth is required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 characters'),
    body('confirmPassword').notEmpty(),
  ],
  validate,
  registerWorker
);

router.post(
  '/client/register',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 characters'),
    body('categoryNeeded').notEmpty().withMessage('Category is required'),
  ],
  validate,
  registerClient
);

router.post(
  '/login',
  [
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  login
);

router.post('/otp/send', [body('phone').notEmpty()], validate, sendOtp);
router.post('/otp/verify', [body('phone').notEmpty(), body('otp').notEmpty()], validate, verifyOtp);
router.get('/me', protect, getMe);

module.exports = router;
