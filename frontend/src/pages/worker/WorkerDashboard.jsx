import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { workerAPI } from '../../services/api';
import { formatDate, statusLabel } from '../../utils/format';
import { workerLinks } from './workerLinks';
import './Worker.css';

const WorkerDashboard = () => {
  const [data, setData] = useState({ leads: [], stats: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workerAPI.getDashboard()
      .then(({ data: res }) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  const recentLeads = data.leads?.slice(0, 5) || [];

  return (
    <DashboardLayout links={workerLinks} title="Worker Panel">
      <h1 className="page-title">Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card"><h3>Pending</h3><div className="value">{data.stats?.pending || 0}</div></div>
        <div className="stat-card"><h3>Accepted</h3><div className="value">{data.stats?.accepted || 0}</div></div>
        <div className="stat-card"><h3>Rejected</h3><div className="value">{data.stats?.rejected || 0}</div></div>
      </div>
      <div className="card">
        <div className="card-header-row">
          <h2>Recent Lead Requests</h2>
          <Link to="/worker/leads" className="btn btn-outline btn-sm">View All</Link>
        </div>
        {recentLeads.length === 0 ? (
          <p className="empty-state">No lead requests yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.clientName}</td>
                    <td>{lead.serviceCategory}</td>
                    <td>{formatDate(lead.requestDate)}</td>
                    <td><span className={`badge badge-${lead.status}`}>{statusLabel(lead.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default WorkerDashboard;
