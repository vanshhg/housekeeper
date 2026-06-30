import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import '../public/Public.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [useEmail, setUseEmail] = useState(true);
  const [form, setForm] = useState({ email: '', phone: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = useEmail
        ? { email: form.email, password: form.password }
        : { phone: form.phone, password: form.password };
      const { data } = await authAPI.login(payload);
      if (data.data.user.role !== 'admin') {
        toast.error('Admin access only');
        return;
      }
      login(data.data.user, data.data.token);
      toast.success('Admin login successful');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Admin Login</h1>
        <p className="auth-subtitle">System administration panel</p>
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button type="button" className={`btn btn-sm ${useEmail ? 'btn-primary' : 'btn-outline'}`} onClick={() => setUseEmail(true)}>Email</button>
          <button type="button" className={`btn btn-sm ${!useEmail ? 'btn-primary' : 'btn-outline'}`} onClick={() => setUseEmail(false)}>Phone</button>
        </div>
        <form onSubmit={handleSubmit}>
          {useEmail ? (
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
          ) : (
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            </div>
          )}
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
