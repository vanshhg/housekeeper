import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { workerAPI } from '../../services/api';
import { formatDate, statusLabel } from '../../utils/format';
import { workerLinks } from './workerLinks';
import './Worker.css';

const WorkerLeads = () => {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const fetchLeads = () => {
    workerAPI.getDashboard()
      .then(({ data }) => setLeads(data.data.leads || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchLeads(); }, []);

  const handleAccept = async (id) => {
    setActionId(id);
    try {
      const { data } = await workerAPI.acceptLead(id);
      toast.success(data.message);
      navigate('/worker/payment', { state: { leadId: id } });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionId(null);
    }
  };

  const handleReject = async (id) => {
    setActionId(id);
    try {
      await workerAPI.rejectLead(id);
      toast.success('Lead rejected');
      fetchLeads();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionId(null);
    }
  };

  return (
    <DashboardLayout links={workerLinks} title="Worker Panel">
      <h1 className="page-title">Lead Requests</h1>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : leads.length === 0 ? (
        <div className="card empty-state">No leads available.</div>
      ) : (
        <div className="leads-grid">
          {leads.map((lead) => (
            <div key={lead._id} className="card lead-card">
              <div className="lead-header">
                <h3>{lead.clientName}</h3>
                <span className={`badge badge-${lead.status}`}>{statusLabel(lead.status)}</span>
              </div>
              <div className="lead-details">
                <p><strong>Category:</strong> {lead.serviceCategory}</p>
                <p><strong>Phone:</strong> {lead.phone}</p>
                {lead.address && <p><strong>Address:</strong> {lead.address}</p>}
                <p><strong>Date:</strong> {formatDate(lead.requestDate)}</p>
              </div>
              {lead.status === 'pending' && (
                <div className="lead-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={actionId === lead._id}
                    onClick={() => handleAccept(lead._id)}
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    disabled={actionId === lead._id}
                    onClick={() => handleReject(lead._id)}
                  >
                    Reject
                  </button>
                </div>
              )}
              {lead.status === 'payment_pending' && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate('/worker/payment', { state: { leadId: lead._id } })}
                >
                  Pay ₹99
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default WorkerLeads;
