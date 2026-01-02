import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

/**
 * ProtectedRoute component that guards routes based on authentication status
 * and admin privileges.
 * 
 * @param children - The component to render if access is granted
 * @param requireAdmin - Whether admin privileges are required (default: true)
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireAdmin = true 
}) => {
  const { currentUser, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!currentUser) {
    return <Navigate to="/admin" state={{ from: location }} replace />;
  }

  // Redirect to login if admin access is required but user is not admin
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/admin" state={{ from: location }} replace />;
  }

  // Render the protected component
  return <>{children}</>;
};