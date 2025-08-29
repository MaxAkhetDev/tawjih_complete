import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { RootState } from '../store/store';

const ProtectedRoute = ({ children, requiredRole, requiresSubscription = false }: {
  children: React.ReactNode;
  requiredRole?: string;
  requiresSubscription?: boolean;
}) => {
  const { isAuthenticated, role, hasActiveSubscription, user } = useSelector((state: RootState) => state.auth);
  const { userOverride } = useSelector((state: RootState) => state.test);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Utiliser l'override de test si disponible, sinon l'utilisateur réel
  const currentUser = userOverride || user;

  // TEMPORAIRE: Désactiver la redirection automatique vers l'inscription
  // pour permettre la navigation libre pendant le développement
  
  // Vérification uniquement pour l'accès à l'abonnement
  if (role === 'etudiant' && location.pathname === '/abonnement' && currentUser) {
    const isInscriptionComplete = currentUser.informations_personnelles_completees &&
                                currentUser.informations_parents_completees &&
                                currentUser.informations_tuteur_completees &&
                                currentUser.informations_baccalaureat_completees &&
                                currentUser.informations_supplementaires_completees &&
                                currentUser.offres_formation_completees;
    
    if (!isInscriptionComplete) {
      return <Navigate to="/inscription" state={{ from: '/abonnement' }} replace />;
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
export const StudentRoute = ({ children, requiresSubscription = true }: {
  children: React.ReactNode;
  requiresSubscription?: boolean;
}) => (
  <ProtectedRoute requiredRole="etudiant" requiresSubscription={requiresSubscription}>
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