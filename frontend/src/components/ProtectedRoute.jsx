import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    const redirect = { worker: '/worker/dashboard', client: '/client/dashboard', admin: '/admin/dashboard' };
    return <Navigate to={redirect[user.role] || '/'} replace />;
  }

  return children;
};

export default ProtectedRoute;
