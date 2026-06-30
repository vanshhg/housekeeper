import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { clientAPI } from '../../services/api';
import { clientLinks } from './clientLinks';
import '../worker/Worker.css';

const ClientDashboard = () => {
  const [data, setData] = useState({ pending: [], accepted: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    clientAPI.getRequests()
      .then(({ data: res }) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  return (
    <DashboardLayout links={clientLinks} title="Client Panel">
      <h1 className="page-title">Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card"><h3>Pending</h3><div className="value">{data.pending?.length || 0}</div></div>
        <div className="stat-card"><h3>Accepted</h3><div className="value">{data.accepted?.length || 0}</div></div>
      </div>
      <div className="card">
        <div className="card-header-row">
          <h2>Quick Actions</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/client/workers" className="btn btn-primary">Browse Workers</Link>
          <Link to="/client/requests" className="btn btn-outline">View Requests</Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
