import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { RootState } from '../store/store';

const ProtectedRoute = ({ children, requiredRole }: {
  children: React.ReactNode;
  requiredRole?: string;
}) => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // NOTE: La vérification du profil pour l'abonnement est maintenant gérée
  // par AbonnementProtectedRoute qui utilise le nouveau système ProfileCompletion

  return children;
};

// Role-specific route guards
export const StudentRoute = ({ children }: {
  children: React.ReactNode;
}) => (
  <ProtectedRoute requiredRole="etudiant">
    {children}
  </ProtectedRoute>
);

export const EmployeeRoute = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute requiredRole="employee">
    {children}
  </ProtectedRoute>
);

export const SecretaireRoute = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute requiredRole="secretaire">
    {children}
  </ProtectedRoute>
);

export const AdminRoute = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute requiredRole="admin">
    {children}
  </ProtectedRoute>
);

// Route pour Admin et Secrétaire (gestion des étudiants)
export const AdminSecretaireRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role !== 'admin' && role !== 'secretaire') {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;