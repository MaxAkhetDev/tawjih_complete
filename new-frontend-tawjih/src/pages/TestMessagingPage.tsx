import React from 'react';
import { MessagerieModerne } from '../components/messaging/MessagerieModerne';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

/**
 * Page de test pour le système de messagerie
 * Cette page peut être utilisée pour tester les fonctionnalités de messagerie
 * en tant qu'utilisateur test
 */
export const TestMessagingPage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Test de Messagerie</h2>
          <p className="text-gray-600 mb-8">Vous devez être connecté pour tester la messagerie.</p>
          <a 
            href="/login" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
          >
            Se connecter
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Test du Système de Messagerie
          </h1>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Informations de test :</h3>
            <ul className="text-blue-800 text-sm space-y-1">
              <li><strong>Utilisateur :</strong> {user.nom} {user.prenom}</li>
              <li><strong>Rôle :</strong> {user.role}</li>
              <li><strong>ID :</strong> {user.id}</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <MessagerieModerne 
            userRole={user.role}
            userId={user.id}
          />
        </div>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-semibold text-yellow-900 mb-2">Fonctionnalités à tester :</h3>
          <ul className="text-yellow-800 text-sm space-y-1">
            {user.role === 'etudiant' ? (
              <>
                <li>✅ Voir le conseiller assigné dans la liste des contacts</li>
                <li>✅ Envoyer un message au conseiller</li>
                <li>❌ Ne pas pouvoir envoyer de messages de diffusion</li>
                <li>❌ Ne pas pouvoir contacter d'autres utilisateurs</li>
              </>
            ) : (
              <>
                <li>✅ Voir tous les contacts disponibles</li>
                <li>✅ Rechercher des contacts</li>
                <li>✅ Envoyer des messages privés à n'importe qui</li>
                <li>✅ Envoyer des messages de diffusion</li>
                <li>✅ Supprimer ses propres messages</li>
              </>
            )}
            <li>✅ Voir les indicateurs de messages non lus</li>
            <li>✅ Marquer les messages comme lus</li>
            <li>✅ Interface responsive</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
