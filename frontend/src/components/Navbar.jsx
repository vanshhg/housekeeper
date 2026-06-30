import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashLink = user?.role === 'worker'
    ? '/worker/dashboard'
    : user?.role === 'client'
      ? '/client/dashboard'
      : user?.role === 'admin'
        ? '/admin/dashboard'
        : null;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🏠</span>
          HouseKeeper
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {!isAuthenticated ? (
            <>
              <Link to="/worker/login" className="nav-btn-outline">Worker Login</Link>
              <Link to="/client/login" className="nav-btn-primary">Client Login</Link>
            </>
          ) : (
            <>
              {dashLink && <Link to={dashLink}>Dashboard</Link>}
              <button type="button" className="nav-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
