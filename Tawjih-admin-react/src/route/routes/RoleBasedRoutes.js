import React from 'react';
import { useSelector } from 'react-redux';
import AdminRoutes from './AdminRoutes';
import EtudiantRoutes from './EtudiantRoutes';
import SecretaireRoutes from './SecretaireRoutes';
import EmployeeRoutes from './EmployeeRoutes';

const RoleBasedRoutes = () => {
  const { authUser } = useSelector((state) => state.auth);

  switch (authUser?.role) {
    case 'admin':
      return AdminRoutes;
    case 'etudiant':
      return EtudiantRoutes;
    case 'secretaire':
      return SecretaireRoutes;
    case 'employee':
      return EmployeeRoutes;
    default:
      return null;
  }
};

export default RoleBasedRoutes;