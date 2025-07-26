// @ts-nocheck
import React from 'react';

const StatusBadge = ({ status, type = 'default' }) => {
  const getStatusStyles = () => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    
    switch (type) {
      case 'candidature':
        switch (status) {
          case 'En attente':
            return `${baseClasses} bg-yellow-100 text-yellow-800`;
          case 'Acceptée':
            return `${baseClasses} bg-green-100 text-green-800`;
          case 'Refusée':
            return `${baseClasses} bg-red-100 text-red-800`;
          default:
            return `${baseClasses} bg-gray-100 text-gray-800`;
        }
      
      case 'document':
        switch (status) {
          case 'Approuvé':
            return `${baseClasses} bg-green-100 text-green-800`;
          case 'Rejeté':
            return `${baseClasses} bg-red-100 text-red-800`;
          case 'En attente':
            return `${baseClasses} bg-yellow-100 text-yellow-800`;
          case 'Vérifié':
            return `${baseClasses} bg-blue-100 text-blue-800`;
          default:
            return `${baseClasses} bg-gray-100 text-gray-800`;
        }
      
      case 'paiement':
        switch (status) {
          case 'Payé':
            return `${baseClasses} bg-green-100 text-green-800`;
          case 'En attente':
            return `${baseClasses} bg-yellow-100 text-yellow-800`;
          case 'Échoué':
            return `${baseClasses} bg-red-100 text-red-800`;
          case 'Remboursé':
            return `${baseClasses} bg-blue-100 text-blue-800`;
          default:
            return `${baseClasses} bg-gray-100 text-gray-800`;
        }
      
      case 'abonnement':
        switch (status) {
          case 'Actif':
            return `${baseClasses} bg-green-100 text-green-800`;
          case 'Expiré':
            return `${baseClasses} bg-red-100 text-red-800`;
          case 'Suspendu':
            return `${baseClasses} bg-yellow-100 text-yellow-800`;
          default:
            return `${baseClasses} bg-gray-100 text-gray-800`;
        }
      
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <span className={getStatusStyles()}>
      {status}
    </span>
  );
};

export default StatusBadge;