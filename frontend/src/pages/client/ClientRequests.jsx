import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { clientAPI } from '../../services/api';
import { formatDate, statusLabel } from '../../utils/format';
import { clientLinks } from './clientLinks';
import '../worker/Worker.css';

const ClientRequests = () => {
  const [data, setData] = useState({ pending: [], accepted: [], all: [] });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');

  useEffect(() => {
    clientAPI.getRequests()
      .then(({ data: res }) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const list = tab === 'pending' ? data.pending : data.accepted;

  return (
    <DashboardLayout links={clientLinks} title="Client Panel">
      <h1 className="page-title">Request Status</h1>
      <div className="tabs">
        <button type="button" className={tab === 'pending' ? 'active' : ''} onClick={() => setTab('pending')}>
          Pending ({data.pending?.length || 0})
        </button>
        <button type="button" className={tab === 'accepted' ? 'active' : ''} onClick={() => setTab('accepted')}>
          Accepted ({data.accepted?.length || 0})
        </button>
      </div>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : list.length === 0 ? (
        <div className="card empty-state">No {tab} requests.</div>
      ) : (
        <div className="leads-grid">
          {list.map((lead) => (
            <div key={lead._id} className="card lead-card">
              <div className="lead-header">
                <h3>{lead.worker?.fullName || 'Worker'}</h3>
                <span className={`badge badge-${lead.status}`}>{statusLabel(lead.status)}</span>
              </div>
              <div className="lead-details">
                <p><strong>Category:</strong> {lead.serviceCategory}</p>
                <p><strong>Worker Phone:</strong> {lead.worker?.phone}</p>
                <p><strong>Date:</strong> {formatDate(lead.requestDate)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default ClientRequests;
