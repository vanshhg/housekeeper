import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/public/Home';
import About from './pages/public/About';
import Contact from './pages/public/Contact';

import WorkerRegister from './pages/auth/WorkerRegister';
import WorkerLogin from './pages/auth/WorkerLogin';
import ClientRegister from './pages/auth/ClientRegister';
import ClientLogin from './pages/auth/ClientLogin';
import OtpVerify from './pages/auth/OtpVerify';
import AdminLogin from './pages/auth/AdminLogin';

import WorkerDashboard from './pages/worker/WorkerDashboard';
import WorkerLeads from './pages/worker/WorkerLeads';
import WorkerPayment from './pages/worker/WorkerPayment';
import WorkerProfile from './pages/worker/WorkerProfile';

import ClientDashboard from './pages/client/ClientDashboard';
import ClientWorkers from './pages/client/ClientWorkers';
import ClientRequests from './pages/client/ClientRequests';
import ClientProfile from './pages/client/ClientProfile';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminWorkers from './pages/admin/AdminWorkers';
import AdminClients from './pages/admin/AdminClients';
import AdminLeads from './pages/admin/AdminLeads';
import AdminRevenue from './pages/admin/AdminRevenue';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/worker/register" element={<WorkerRegister />} />
        <Route path="/worker/login" element={<WorkerLogin />} />
        <Route path="/client/register" element={<ClientRegister />} />
        <Route path="/client/login" element={<ClientLogin />} />
        <Route path="/otp-verify" element={<OtpVerify />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/worker/dashboard" element={<ProtectedRoute roles={['worker']}><WorkerDashboard /></ProtectedRoute>} />
        <Route path="/worker/leads" element={<ProtectedRoute roles={['worker']}><WorkerLeads /></ProtectedRoute>} />
        <Route path="/worker/payment" element={<ProtectedRoute roles={['worker']}><WorkerPayment /></ProtectedRoute>} />
        <Route path="/worker/profile" element={<ProtectedRoute roles={['worker']}><WorkerProfile /></ProtectedRoute>} />

        <Route path="/client/dashboard" element={<ProtectedRoute roles={['client']}><ClientDashboard /></ProtectedRoute>} />
        <Route path="/client/workers" element={<ProtectedRoute roles={['client']}><ClientWorkers /></ProtectedRoute>} />
        <Route path="/client/requests" element={<ProtectedRoute roles={['client']}><ClientRequests /></ProtectedRoute>} />
        <Route path="/client/profile" element={<ProtectedRoute roles={['client']}><ClientProfile /></ProtectedRoute>} />

        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/workers" element={<ProtectedRoute roles={['admin']}><AdminWorkers /></ProtectedRoute>} />
        <Route path="/admin/clients" element={<ProtectedRoute roles={['admin']}><AdminClients /></ProtectedRoute>} />
        <Route path="/admin/leads" element={<ProtectedRoute roles={['admin']}><AdminLeads /></ProtectedRoute>} />
        <Route path="/admin/revenue" element={<ProtectedRoute roles={['admin']}><AdminRevenue /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;
