import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { adminAPI } from '../../services/api';
import { adminLinks } from './adminLinks';

const AdminWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchWorkers = () => {
    setLoading(true);
    adminAPI.getWorkers(search)
      .then(({ data }) => setWorkers(data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchWorkers(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWorkers();
  };

  const handleBlock = async (id) => {
    try {
      const { data } = await adminAPI.toggleBlock(id);
      toast.success(data.message);
      fetchWorkers();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this worker?')) return;
    try {
      await adminAPI.deleteWorker(id);
      toast.success('Worker deleted');
      fetchWorkers();
      setSelected(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const viewDetails = async (id) => {
    try {
      const { data } = await adminAPI.getWorker(id);
      setSelected(data.data);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Admin Panel">
      <h1 className="page-title">Worker Management</h1>
      <form className="search-bar" onSubmit={handleSearch}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or phone..." />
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
                <th>Verified</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((w) => (
                <tr key={w._id}>
                  <td>{w.fullName}</td>
                  <td>{w.phone}</td>
                  <td>{w.isVerified ? 'Yes' : 'No'}</td>
                  <td>{w.isBlocked ? 'Blocked' : 'Active'}</td>
                  <td className="action-btns">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => viewDetails(w._id)}>View</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleBlock(w._id)}>
                      {w.isBlocked ? 'Unblock' : 'Block'}
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(w._id)}>Delete</button>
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
            <h2>{selected.worker?.fullName}</h2>
            <p>Phone: {selected.worker?.phone}</p>
            <p>Gender: {selected.worker?.gender}</p>
            <p>Skills: {(selected.worker?.skills || []).join(', ') || '-'}</p>
            <p>Leads: {selected.leads?.length || 0}</p>
            <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
      <style>{`
        .search-bar { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
        .search-bar input { flex: 1; padding: 0.5rem 0.75rem; border: 1px solid var(--border); border-radius: 8px; }
        .action-btns { display: flex; gap: 0.35rem; flex-wrap: wrap; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 200; }
        .modal { max-width: 400px; width: 90%; }
      `}</style>
    </DashboardLayout>
  );
};

export default AdminWorkers;
