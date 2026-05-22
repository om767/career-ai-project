import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * ProtectedRoute — Guards routes based on authentication and user role.
 * 
 * Usage:
 *   <Route path="/student/*" element={<ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { currentUser, userRole, loading } = useAuth();
  const location = useLocation();

  // Still loading auth state
  if (loading) {
    return (
      <div className="loading-overlay">
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Authenticating...</p>
        </div>
      </div>
    );
  }

  // Not authenticated → redirect to login
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role mismatch → redirect to correct portal
  // If role is unknown yet, don't redirect—wait for auth to finish.
  if (requiredRole && userRole && userRole !== requiredRole) {
    const portalMap = {
      student: '/student',
      institution: '/institution',
      company: '/company',
      startup: '/pitch'
    };
    const correctPath = portalMap[userRole] || '/student';
    return <Navigate to={correctPath} replace />;
  }


  return children;
};

export default ProtectedRoute;
