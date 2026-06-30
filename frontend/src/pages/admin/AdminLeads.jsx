import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { adminAPI } from '../../services/api';
import { formatDate, statusLabel } from '../../utils/format';
import { adminLinks } from './adminLinks';

const TABS = [
  { key: '', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'payment_pending', label: 'Payment Pending' },
  { key: 'completed', label: 'Completed' },
  { key: 'rejected', label: 'Rejected' },
];

const AdminLeads = () => {
  const [leads, setLeads] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminAPI.getLeads(status || undefined)
      .then(({ data }) => setLeads(data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <DashboardLayout links={adminLinks} title="Admin Panel">
      <h1 className="page-title">Lead Management</h1>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} type="button" className={status === t.key ? 'active' : ''} onClick={() => setStatus(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Worker</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l._id}>
                  <td>{l.clientName || l.client?.fullName}</td>
                  <td>{l.worker?.fullName}</td>
                  <td>{l.serviceCategory}</td>
                  <td>{formatDate(l.requestDate)}</td>
                  <td><span className={`badge badge-${l.status}`}>{statusLabel(l.status)}</span></td>
                  <td>{l.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && <p className="empty-state">No leads found.</p>}
        </div>
      )}
      <style>{`.tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; } .tabs button { padding: 0.5rem 0.85rem; border: 1px solid var(--border); background: white; border-radius: 8px; } .tabs button.active { background: var(--primary); color: white; border-color: var(--primary); }`}</style>
    </DashboardLayout>
  );
};

export default AdminLeads;
