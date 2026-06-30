import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { adminAPI } from '../../services/api';
import { formatCurrency, formatDate } from '../../utils/format';
import { adminLinks } from './adminLinks';

const AdminRevenue = () => {
  const [data, setData] = useState({ totalRevenue: 0, payments: [], workerPayments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getRevenue()
      .then(({ data: res }) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout links={adminLinks} title="Admin Panel">
      <h1 className="page-title">Revenue Management</h1>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <div className="value">{formatCurrency(data.totalRevenue)}</div>
            </div>
            <div className="stat-card">
              <h3>Worker Payments</h3>
              <div className="value">{data.workerPayments}</div>
            </div>
          </div>
          <div className="card table-wrap">
            <h2 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Payment History</h2>
            <table>
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Worker</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.payments.map((p) => (
                  <tr key={p._id}>
                    <td>{p.transactionId}</td>
                    <td>{p.worker?.fullName}</td>
                    <td>{formatCurrency(p.amount)}</td>
                    <td>{formatDate(p.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.payments.length === 0 && <p className="empty-state">No payments yet.</p>}
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default AdminRevenue;
