import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/DashboardLayout';
import { paymentAPI } from '../../services/api';
import { workerLinks } from './workerLinks';
import './Worker.css';

const WorkerPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const leadId = location.state?.leadId;
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!leadId) {
      toast.error('No lead selected for payment');
      navigate('/worker/leads');
      return;
    }
    paymentAPI.getPayment(leadId)
      .then(({ data }) => setPayment(data.data))
      .catch((err) => {
        toast.error(err.message);
        navigate('/worker/leads');
      })
      .finally(() => setLoading(false));
  }, [leadId, navigate]);

  const handlePay = async () => {
    setPaying(true);
    try {
      const { data } = await paymentAPI.process(leadId);
      toast.success(data.message);
      navigate('/worker/leads');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  return (
    <DashboardLayout links={workerLinks} title="Worker Panel">
      <h1 className="page-title">Payment</h1>
      <div className="card payment-card">
        <div className="payment-icon">💳</div>
        <h2>Complete Lead Payment</h2>
        <p className="payment-desc">{payment?.description}</p>
        <div className="payment-amount">₹{payment?.amount || 99}</div>
        <p className="payment-note">Pay the lead acceptance fee to complete this request. Status will update on all dashboards.</p>
        <button type="button" className="btn btn-primary" onClick={handlePay} disabled={paying}>
          {paying ? 'Processing...' : 'Pay ₹99 Now'}
        </button>
        <button type="button" className="btn btn-outline" style={{ marginTop: '0.75rem' }} onClick={() => navigate('/worker/leads')}>
          Cancel
        </button>
      </div>
    </DashboardLayout>
  );
};

export default WorkerPayment;
