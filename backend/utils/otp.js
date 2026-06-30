const Otp = require('../models/Otp');

const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const sendOtp = async (phone, purpose = 'registration') => {
  const otp = generateOtp();
  const expireMinutes = parseInt(process.env.OTP_EXPIRE_MINUTES, 10) || 10;
  const expiresAt = new Date(Date.now() + expireMinutes * 60 * 1000);

  await Otp.deleteMany({ phone, purpose });
  await Otp.create({ phone, otp, expiresAt, purpose });

  console.log(`[OTP] Phone: ${phone} | OTP: ${otp} | Expires in ${expireMinutes} min`);
  return { success: true, message: 'OTP sent successfully' };
};

const verifyOtp = async (phone, otp, purpose = 'registration') => {
  const record = await Otp.findOne({ phone, purpose }).sort({ createdAt: -1 });
  if (!record) return { valid: false, message: 'OTP not found. Please request a new one.' };
  if (record.expiresAt < new Date()) return { valid: false, message: 'OTP has expired.' };
  if (record.otp !== otp) return { valid: false, message: 'Invalid OTP.' };

  await Otp.deleteMany({ phone, purpose });
  return { valid: true, message: 'OTP verified successfully' };
};

module.exports = { sendOtp, verifyOtp, generateOtp };
