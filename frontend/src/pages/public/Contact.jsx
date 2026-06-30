import { useState } from 'react';
import toast from 'react-hot-toast';
import './Public.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="public-page container page-content">
      <h1 className="page-title">Contact Us</h1>
      <div className="contact-grid">
        <div className="card contact-info">
          <h3>Get in Touch</h3>
          <p>📧 support@housekeeper.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Mumbai, India</p>
        </div>
        <form className="card contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
