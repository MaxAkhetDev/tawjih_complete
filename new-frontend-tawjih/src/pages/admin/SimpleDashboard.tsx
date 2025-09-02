// @ts-nocheck
import React from 'react';
import { useSelector } from 'react-redux';
import { Users, BarChart3 } from 'lucide-react';

const SimpleDashboard = () => {
  const { user, role, isAuthenticated } = useSelector(state => state.auth);

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Bonjour, {user?.first_name || user?.prenom} !
            </h1>
            <p className="text-orange-100">
              Tableau de bord administrateur - Version simplifiée
            </p>
            <p className="text-orange-200 text-sm mt-2">
              Rôle: {role} | Authentifié: {isAuthenticated ? 'Oui' : 'Non'}
            </p>
          </div>
          <div className="hidden md:block">
            <BarChart3 className="h-16 w-16 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Simple Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 rounded-md bg-blue-100">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Dashboard</p>
              <p className="text-2xl font-bold text-gray-900">Fonctionnel</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 rounded-md bg-green-100">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Authentification</p>
              <p className="text-2xl font-bold text-gray-900">OK</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 rounded-md bg-orange-100">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Accès Admin</p>
              <p className="text-2xl font-bold text-gray-900">Autorisé</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Information de debug
        </h2>
        <div className="space-y-2 text-sm">
          <p><strong>ID utilisateur:</strong> {user?.id}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Nom:</strong> {user?.first_name || user?.prenom} {user?.last_name || user?.nom}</p>
          <p><strong>Rôle:</strong> {user?.role}</p>
          <p><strong>Statut:</strong> {user?.status}</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;
