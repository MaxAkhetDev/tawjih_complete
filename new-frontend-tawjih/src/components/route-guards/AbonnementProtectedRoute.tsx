import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { RootState } from '../../store/store';
import { etudiantApi } from '../../services/etudiantApi';
import { Loader2 } from 'lucide-react';

interface AbonnementProtectedRouteProps {
  children: React.ReactNode;
}

const AbonnementProtectedRoute: React.FC<AbonnementProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, role, user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [profileComplete, setProfileComplete] = useState(false);

  // Vérifier l'authentification
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérifier le rôle (uniquement pour les étudiants)
  if (role !== 'etudiant') {
    return <Navigate to="/unauthorized" replace />;
  }

  useEffect(() => {
    const checkProfileCompletion = async () => {
      console.log('🔍 Debug - Structure de l\'objet user:', user);
      console.log('🔍 Debug - user.id:', user?.id);
      
      if (!user?.id) {
        console.error('❌ Pas d\'ID utilisateur trouvé');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        console.log('� Chargement des données étudiant pour user_id:', user.id);
        
        // Étape 1: Récupérer les données étudiant via user.id (comme dans le Dashboard)
        const etudiantResponse = await etudiantApi.fetchByUserId(user.id.toString());
        console.log('📥 Réponse étudiant:', etudiantResponse);
        
        const etudiant = etudiantResponse.etudiant;
        
        if (!etudiant?.id) {
          console.error('❌ Pas d\'ID étudiant trouvé dans la réponse:', etudiant);
          setLoading(false);
          return;
        }

        console.log('🔍 Vérification completion inscription étudiant ID:', etudiant.id);
        
        // Étape 2: Utiliser l'API ProfileCompletion avec l'ID étudiant (comme dans CompactProfileCompletion)
        const response = await etudiantApi.getProfileCompletion(etudiant.id.toString());
        console.log('📊 Réponse API ProfileCompletion:', response);
        
        if (response.status && response.data) {
          const percentage = response.data.completion_percentage;
          const isComplete = response.data.is_complete;
          const missingSections = response.data.missing_sections;
          
          // Console log détaillé du pourcentage
          console.log('=================================');
          console.log('📊 STATUT INSCRIPTION ÉTUDIANT');
          console.log('=================================');
          console.log(`📈 Pourcentage de completion: ${percentage}%`);
          console.log(`✅ Inscription complète: ${isComplete ? 'OUI' : 'NON'}`);
          console.log(`📋 Sections manquantes: ${missingSections.length > 0 ? missingSections.join(', ') : 'Aucune'}`);
          console.log('=================================');
          
          // L'inscription est complète si elle atteint 100%
          const isCompleteCheck = percentage >= 100;
          setProfileComplete(isCompleteCheck);
          
          if (isCompleteCheck) {
            console.log('✅ Inscription étudiant complète - Accès autorisé à l\'abonnement');
          } else {
            console.log('❌ Inscription étudiant incomplète - Redirection vers inscription');
          }
        } else {
          console.error('❌ Erreur dans la réponse API:', response);
          setProfileComplete(false);
        }
      } catch (error) {
        console.error('❌ Erreur lors de la vérification de l\'inscription:', error);
        setProfileComplete(false);
      } finally {
        setLoading(false);
      }
    };

    checkProfileCompletion();
  }, [user?.id]);

  // Afficher un loader pendant la vérification
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <Loader2 className="h-8 w-8 text-blue-600 mx-auto mb-4 animate-spin" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Vérification de l'inscription
          </h3>
          <p className="text-gray-600">
            Vérification de la complétude de votre inscription...
          </p>
        </div>
      </div>
    );
  }

  // Si l'inscription n'est pas complète, rediriger vers l'inscription
  if (!profileComplete) {
    console.log('🔄 Redirection vers inscription pour compléter le profil étudiant');
    return (
      <Navigate 
        to="/inscription" 
        state={{ 
          from: location.pathname,
          message: "Vous devez compléter votre inscription avant d'accéder aux abonnements."
        }} 
        replace 
      />
    );
  }

  // Si l'inscription est complète, afficher la page d'abonnement
  console.log('✅ Accès autorisé à la page d\'abonnement');
  return <>{children}</>;
};

export default AbonnementProtectedRoute;
