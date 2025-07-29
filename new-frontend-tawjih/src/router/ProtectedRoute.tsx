// @ts-nocheck
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole, requiresSubscription = false }) => {
  const { isAuthenticated, role, hasActiveSubscription, hasCompletedInscriptions } = useSelector(state => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Empêcher l'accès à l'abonnement si l'inscription n'est pas complète
  if (role === 'etudiant' && !hasCompletedInscriptions) {
    // Si l'utilisateur tente d'accéder à /abonnement, le rediriger vers /profil
    if (location.pathname.startsWith('/abonnement')) {
      return <Navigate to="/profil" replace />;
    }
  }

  // For students without subscription, only allow certain routes
  // if (role === 'etudiant') {
  //   const allowedRoutes = ['/dashboard', '/profil', '/universites', '/abonnement'];
  //   const currentPath = location.pathname;
    
  //   if (!allowedRoutes.some(route => currentPath.startsWith(route))) {
  //     return <Navigate to="/abonnement" replace />;
  //   }
  // }

  return children;
};

// Role-specific route guards
export const StudentRoute = ({ children, requiresSubscription = true }) => (
  <ProtectedRoute requiredRole="etudiant" requiresSubscription={requiresSubscription}>
    {children}
  </ProtectedRoute>
);

export const EmployeeRoute = ({ children }) => (
  <ProtectedRoute requiredRole="employee">
    {children}
  </ProtectedRoute>
);

export const SecretaireRoute = ({ children }) => (
  <ProtectedRoute requiredRole="secretaire">
    {children}
  </ProtectedRoute>
);

export const AdminRoute = ({ children }) => (
  <ProtectedRoute requiredRole="admin">
    {children}
  </ProtectedRoute>
);

export default ProtectedRoute;