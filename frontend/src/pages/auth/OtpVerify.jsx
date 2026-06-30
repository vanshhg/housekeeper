import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import '../public/Public.css';

const OtpVerify = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const phone = location.state?.phone || '';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!phone) {
      toast.error('Phone number missing. Please register again.');
      navigate('/worker/register');
      return;
    }
    setLoading(true);
    try {
      const { data } = await authAPI.verifyOtp({ phone, otp });
      login(data.data.user, data.data.token);
      toast.success('Phone verified successfully!');
      navigate('/worker/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await authAPI.sendOtp(phone);
      toast.success('OTP sent! Check server console in dev mode.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>OTP Verification</h1>
        <p className="auth-subtitle">
          Enter the 6-digit OTP sent to <strong>{phone || 'your phone'}</strong>
        </p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Dev mode: OTP is printed in the backend terminal console.
        </p>
        <form onSubmit={handleVerify}>
          <div className="form-group">
            <label>OTP Code</label>
            <input
              className="otp-single"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
        <p className="auth-footer">
          Didn&apos;t receive OTP?{' '}
          <button type="button" className="link-btn" onClick={handleResend} disabled={resending || !phone}>
            {resending ? 'Sending...' : 'Resend OTP'}
          </button>
        </p>
      </div>
      <style>{`.link-btn { background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; }`}</style>
    </div>
  );
};

export default OtpVerify;
