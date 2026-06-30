import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { adminAPI } from '../../services/api';
import { formatCurrency } from '../../utils/format';
import { adminLinks } from './adminLinks';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getDashboard()
      .then(({ data }) => setStats(data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  const cards = [
    { label: 'Total Workers', value: stats?.totalWorkers },
    { label: 'Total Clients', value: stats?.totalClients },
    { label: 'Total Leads', value: stats?.totalLeads },
    { label: 'Total Revenue', value: formatCurrency(stats?.totalRevenue) },
    { label: 'Accepted', value: stats?.acceptedRequests },
    { label: 'Rejected', value: stats?.rejectedRequests },
  ];

  return (
    <DashboardLayout links={adminLinks} title="Admin Panel">
      <h1 className="page-title">Admin Dashboard</h1>
      <div className="stats-grid">
        {cards.map((c) => (
          <div key={c.label} className="stat-card">
            <h3>{c.label}</h3>
            <div className="value">{c.value ?? 0}</div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
