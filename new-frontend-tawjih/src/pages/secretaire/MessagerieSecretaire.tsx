import React from 'react';
import { MessagerieModerne } from '../../components/messaging/MessagerieModerne';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

export const MessagerieSecretaire: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Vous devez être connecté pour accéder à la messagerie.</p>
      </div>
    );
  }

  return (
    <div className="h-screen">
      <MessagerieModerne 
        userRole="secretaire"
        userId={user.id}
      />
    </div>
  );
};
