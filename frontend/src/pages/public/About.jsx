import './Public.css';

const About = () => (
  <div className="public-page container page-content">
    <h1 className="page-title">About HouseKeeper</h1>
    <div className="card about-card">
      <p>
        HouseKeeper is a complete management platform connecting households with skilled domestic workers.
        Our mission is to make hiring help simple, transparent, and trustworthy for everyone.
      </p>
      <h3>For Clients</h3>
      <p>Browse verified workers, send service requests, and track status from your dashboard.</p>
      <h3>For Workers</h3>
      <p>Register, verify your phone, receive lead requests, and grow your client base.</p>
      <h3>For Admins</h3>
      <p>Manage users, monitor leads, track revenue, and keep the platform running smoothly.</p>
    </div>
  </div>
);

export default About;
