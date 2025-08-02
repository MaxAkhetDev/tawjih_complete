import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../../store/store';
import { AlertCircle, User, Settings } from 'lucide-react';

const ProfileContainer: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const { userOverride } = useSelector((state: RootState) => state.test);

  // Utiliser l'override de test si disponible, sinon l'utilisateur réel
  const currentUser = userOverride || user;

  const handleCompleteInscription = () => {
    navigate('/inscription');
  };

  // Vérifier si l'inscription est complète
  const isInscriptionComplete = currentUser ? (
    currentUser.informations_personnelles_completees &&
    currentUser.informations_parents_completees &&
    currentUser.informations_tuteur_completees &&
    currentUser.informations_baccalaureat_completees &&
    currentUser.informations_supplementaires_completees &&
    currentUser.offres_formation_completees
  ) : false;

  // Si l'inscription n'est pas complète, cela sera géré par ProtectedRoute
  // Pas besoin d'afficher un message temporaire car l'utilisateur sera automatiquement redirigé

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <User className="h-8 w-8 text-primary mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Profil Étudiant
                </h1>
                <p className="text-gray-600 mt-1">
                  Consultez et gérez vos informations personnelles
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                ✓ Inscription complète
              </span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Informations personnelles
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Nom d'utilisateur
                  </label>
                  <p className="text-sm text-gray-900">
                    {user?.username || 'Non défini'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <p className="text-sm text-gray-900">
                    {user?.email || 'Non défini'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Rôle
                  </label>
                  <p className="text-sm text-gray-900">
                    {user?.role || 'Non défini'}
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Statut du compte
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Statut
                  </label>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Actif
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Date d'inscription
                  </label>
                  <p className="text-sm text-gray-900">
                    {user?.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : 'Non définie'}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex space-x-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center">
                <Settings className="h-4 w-4 mr-2" />
                Modifier le profil
              </button>
              
              <button 
                onClick={handleCompleteInscription}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Compléter l'inscription
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileContainer;