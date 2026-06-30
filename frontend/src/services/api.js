import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    return Promise.reject({ message, response: error.response });
  }
);

export default api;

export const authAPI = {
  registerWorker: (data) => api.post('/auth/worker/register', data),
  registerClient: (data) => api.post('/auth/client/register', data),
  login: (data) => api.post('/auth/login', data),
  sendOtp: (phone) => api.post('/auth/otp/send', { phone }),
  verifyOtp: (data) => api.post('/auth/otp/verify', data),
  getCategories: () => api.get('/auth/categories'),
  getMe: () => api.get('/auth/me'),
};

export const workerAPI = {
  getDashboard: () => api.get('/worker/dashboard'),
  updateProfile: (data) => api.put('/worker/profile', data),
  acceptLead: (id) => api.put(`/worker/leads/${id}/accept`),
  rejectLead: (id) => api.put(`/worker/leads/${id}/reject`),
};

export const clientAPI = {
  getWorkers: (category) => api.get('/client/workers', { params: { category } }),
  sendRequest: (data) => api.post('/client/requests', data),
  getRequests: () => api.get('/client/requests'),
  updateProfile: (data) => api.put('/client/profile', data),
};

export const paymentAPI = {
  getPayment: (leadId) => api.get(`/payments/lead/${leadId}`),
  process: (leadId) => api.post('/payments/process', { leadId }),
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getWorkers: (search) => api.get('/admin/workers', { params: { search } }),
  getWorker: (id) => api.get(`/admin/workers/${id}`),
  toggleBlock: (id) => api.put(`/admin/workers/${id}/toggle-block`),
  deleteWorker: (id) => api.delete(`/admin/workers/${id}`),
  getClients: (search) => api.get('/admin/clients', { params: { search } }),
  getClient: (id) => api.get(`/admin/clients/${id}`),
  deleteClient: (id) => api.delete(`/admin/clients/${id}`),
  getLeads: (status) => api.get('/admin/leads', { params: { status } }),
  getRevenue: () => api.get('/admin/revenue'),
};
