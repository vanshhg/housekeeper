import { Link } from 'react-router-dom';
import './Public.css';

const Home = () => (
  <div className="public-page">
    <section className="hero">
      <div className="container hero-content">
        <h1>Find Trusted Housekeepers Near You</h1>
        <p>
          Connect with verified workers for cooking, cleaning, gardening, babysitting, and more.
          Simple booking. Secure payments. Reliable service.
        </p>
        <div className="hero-actions">
          <Link to="/client/register" className="btn btn-primary btn-lg">Hire a Worker</Link>
          <Link to="/worker/register" className="btn btn-outline btn-lg">Join as Worker</Link>
        </div>
      </div>
    </section>

    <section className="features container">
      <h2>Why HouseKeeper?</h2>
      <div className="features-grid">
        <div className="feature-card">
          <span className="feature-icon">✓</span>
          <h3>Verified Workers</h3>
          <p>OTP-verified profiles with ratings and skills.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⚡</span>
          <h3>Quick Requests</h3>
          <p>Send lead requests and get responses fast.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Secure Platform</h3>
          <p>Role-based access and transparent lead tracking.</p>
        </div>
      </div>
    </section>

    <section className="cta-section">
      <div className="container">
        <h2>Ready to get started?</h2>
        <div className="cta-buttons">
          <Link to="/worker/login">Worker Login</Link>
          <Link to="/client/login">Client Login</Link>
          <Link to="/admin/login">Admin</Link>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
