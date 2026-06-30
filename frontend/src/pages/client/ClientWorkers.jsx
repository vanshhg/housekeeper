import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { clientAPI } from '../../services/api';
import { clientLinks } from './clientLinks';
import './Client.css';

const ClientWorkers = () => {
  const { user } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(null);
  const [address, setAddress] = useState(user?.address || '');

  useEffect(() => {
    clientAPI.getWorkers(user?.categoryNeeded)
      .then(({ data }) => setWorkers(data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [user?.categoryNeeded]);

  const handleRequest = async (workerId) => {
    setSending(workerId);
    try {
      await clientAPI.sendRequest({ workerId, address });
      toast.success('Request sent successfully!');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(null);
    }
  };

  return (
    <DashboardLayout links={clientLinks} title="Client Panel">
      <h1 className="page-title">Find Workers</h1>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Your Address (optional, for requests)</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter your address" />
        </div>
      </div>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : workers.length === 0 ? (
        <div className="card empty-state">No workers available for your category.</div>
      ) : (
        <div className="workers-grid">
          {workers.map((w) => (
            <div key={w._id} className="card worker-card">
              <div className="worker-avatar">
                {w.profileImage ? <img src={w.profileImage} alt="" /> : <span>{w.fullName?.[0]}</span>}
              </div>
              <h3>{w.fullName}</h3>
              <p className="worker-skills">{(w.skills || []).join(', ') || 'General Services'}</p>
              <div className="worker-meta">
                <span>⭐ {w.rating?.toFixed(1)}</span>
                <span className={`avail avail-${w.availability}`}>{w.availability}</span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%', marginTop: '1rem' }}
                disabled={sending === w._id || w.availability === 'offline'}
                onClick={() => handleRequest(w._id)}
              >
                {sending === w._id ? 'Sending...' : 'Send Request'}
              </button>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default ClientWorkers;
