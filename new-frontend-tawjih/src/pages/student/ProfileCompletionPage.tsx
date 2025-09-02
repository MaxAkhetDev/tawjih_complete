import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { ProfileCompletionCard } from '../../components/ui/ProfileCompletionCard';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export const ProfileCompletionPage: React.FC = () => {
  const { user, role } = useSelector((state: RootState) => state.auth);
  const [etudiantData, setEtudiantData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  // Fonction pour obtenir la route du dashboard selon le rôle
  const getDashboardRoute = () => {
    switch (role) {
      case 'etudiant':
        return '/dashboard';
      case 'employee':
        return '/employee/dashboard';
      case 'secretaire':
        return '/secretaire/dashboard';
      case 'admin':
        return '/admin/dashboard';
      default:
        return '/dashboard';
    }
  };

  React.useEffect(() => {
    loadEtudiantData();
  }, [user?.id]);

  const loadEtudiantData = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const { etudiantApi } = await import('../../services/etudiantApi');
      const response = await etudiantApi.fetchByUserId(user.id.toString());
      setEtudiantData(response.etudiant);
    } catch (error) {
      console.error('Erreur lors du chargement des données étudiant:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header avec navigation */}
        <div className="mb-6">
          <Link to={getDashboardRoute()} className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour au dashboard
          </Link>
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg shadow-lg p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">
              Complétude de votre profil
            </h1>
            <p className="text-orange-100">
              Suivez votre progression et complétez les sections manquantes
            </p>
          </div>
        </div>

        {/* Contenu principal */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        ) : etudiantData && etudiantData.id ? (
          <ProfileCompletionCard 
            etudiantId={etudiantData.id.toString()}
            onRefresh={loadEtudiantData}
          />
        ) : (
          <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
            <p className="text-gray-600 mb-4">
              Impossible de charger les informations de profil
            </p>
            <Button onClick={loadEtudiantData} variant="outline">
              Réessayer
            </Button>
          </div>
        )}

        {/* Conseils et aide */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Conseils pour compléter votre profil
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">📝 Informations personnelles</h3>
              <p>Assurez-vous que votre nom et prénom sont corrects en français et en arabe.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">👨‍👩‍👧‍👦 Informations des parents</h3>
              <p>Ajoutez au moins un parent avec ses informations complètes.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">🏫 Informations du tuteur</h3>
              <p>Renseignez les informations de votre tuteur académique.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">🎓 Baccalauréat</h3>
              <p>Ajoutez vos informations de baccalauréat et vos notes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
