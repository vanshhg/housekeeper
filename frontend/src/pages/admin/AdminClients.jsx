import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { adminAPI } from '../../services/api';
import { adminLinks } from './adminLinks';

const AdminClients = () => {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchClients = () => {
    setLoading(true);
    adminAPI.getClients(search)
      .then(({ data }) => setClients(data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchClients(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client?')) return;
    try {
      await adminAPI.deleteClient(id);
      toast.success('Client deleted');
      fetchClients();
      setSelected(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const viewDetails = async (id) => {
    try {
      const { data } = await adminAPI.getClient(id);
      setSelected(data.data);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Admin Panel">
      <h1 className="page-title">Client Management</h1>
      <form className="search-bar" onSubmit={(e) => { e.preventDefault(); fetchClients(); }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search clients..." />
        <button type="submit" className="btn btn-primary btn-sm">Search</button>
      </form>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c._id}>
                  <td>{c.fullName}</td>
                  <td>{c.phone}</td>
                  <td>{c.categoryNeeded}</td>
                  <td className="action-btns">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => viewDetails(c._id)}>View</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal card" onClick={(e) => e.stopPropagation()}>
            <h2>{selected.client?.fullName}</h2>
            <p>Phone: {selected.client?.phone}</p>
            <p>Category: {selected.client?.categoryNeeded}</p>
            <p>Address: {selected.client?.address || '-'}</p>
            <p>Leads: {selected.leads?.length || 0}</p>
            <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
      <style>{`
        .search-bar { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
        .search-bar input { flex: 1; padding: 0.5rem 0.75rem; border: 1px solid var(--border); border-radius: 8px; }
        .action-btns { display: flex; gap: 0.35rem; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 200; }
        .modal { max-width: 400px; width: 90%; }
      `}</style>
    </DashboardLayout>
  );
};

export default AdminClients;
