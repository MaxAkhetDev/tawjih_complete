import React, { useState, useEffect } from 'react';
import { Card } from './card';
import { Button } from './Button';
import { 
  User, 
  Users, 
  UserCheck, 
  GraduationCap, 
  CheckCircle, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { etudiantApi, ProfileCompletionData } from '../../services/etudiantApi';
import { useNavigate } from 'react-router-dom';

interface ProfileCompletionCardProps {
  etudiantId: string;
  onRefresh?: () => void;
}

export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({ 
  etudiantId, 
  onRefresh 
}) => {
  const [completionData, setCompletionData] = useState<ProfileCompletionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCompletionData();
  }, [etudiantId]);

  const loadCompletionData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await etudiantApi.getProfileCompletion(etudiantId);
      
      if (response.status) {
        setCompletionData(response.data);
      } else {
        setError('Erreur lors du chargement des données de complétude');
      }
    } catch (error: any) {
      console.error('Erreur lors du chargement de la complétude du profil:', error);
      setError('Impossible de charger les données de complétude');
    } finally {
      setIsLoading(false);
    }
  };

  const getSectionIcon = (sectionKey: string) => {
    switch (sectionKey) {
      case 'personal_info':
        return <User className="h-5 w-5" />;
      case 'parents':
        return <Users className="h-5 w-5" />;
      case 'tuteur':
        return <UserCheck className="h-5 w-5" />;
      case 'baccalaureat':
        return <GraduationCap className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getSectionTitle = (sectionKey: string) => {
    switch (sectionKey) {
      case 'personal_info':
        return 'Informations personnelles';
      case 'parents':
        return 'Informations des parents';
      case 'tuteur':
        return 'Informations du tuteur';
      case 'baccalaureat':
        return 'Informations du baccalauréat';
      default:
        return sectionKey;
    }
  };

  const getCompletionColor = (percentage: number) => {
    if (percentage >= 100) return 'text-green-600';
    if (percentage >= 75) return 'text-blue-600';
    if (percentage >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleNavigateToSection = (sectionKey: string) => {
    // Navigation vers les différentes sections selon la section manquante
    switch (sectionKey) {
      case 'personal_info':
        navigate('/student/inscription/personal');
        break;
      case 'parents':
        navigate('/student/inscription/parent');
        break;
      case 'tuteur':
        navigate('/student/inscription/tuteur');
        break;
      case 'baccalaureat':
        navigate('/student/inscription/baccalaureat');
        break;
      default:
        navigate('/student/inscription');
    }
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </Card>
    );
  }

  if (error || !completionData) {
    return (
      <Card className="p-6 border-red-200 bg-red-50">
        <div className="flex items-center space-x-2 text-red-600">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm">{error || 'Données non disponibles'}</p>
        </div>
        <Button 
          onClick={loadCompletionData}
          variant="outline"
          size="sm"
          className="mt-3"
        >
          Réessayer
        </Button>
      </Card>
    );
  }

  const { completion_percentage, sections, missing_sections } = completionData;

  return (
    <Card className="p-6 border-orange-200 bg-gradient-to-br from-orange-50 to-white">
      <div className="space-y-4">
        {/* En-tête avec pourcentage */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Complétude du profil
          </h3>
          <span className={`text-2xl font-bold ${getCompletionColor(completion_percentage)}`}>
            {completion_percentage}%
          </span>
        </div>

        {/* Barre de progression */}
        <div className="space-y-2">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(completion_percentage)}`}
              style={{ width: `${completion_percentage}%` }}
            />
          </div>
          <p className="text-sm text-gray-600">
            {completionData.completed_sections} sur {completionData.total_sections} sections complétées
          </p>
        </div>

        {/* Liste des sections */}
        <div className="space-y-3">
          {Object.entries(sections).map(([key, section]) => (
            <div key={key} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${section.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {section.completed ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    getSectionIcon(key)
                  )}
                </div>
                <span className={`text-sm font-medium ${section.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                  {getSectionTitle(key)}
                </span>
              </div>
              
              {!section.completed && (
                <Button
                  onClick={() => handleNavigateToSection(key)}
                  size="sm"
                  variant="outline"
                  className="text-orange-600 border-orange-200 hover:bg-orange-50"
                >
                  <span className="text-xs">Compléter</span>
                  <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Message d'encouragement ou félicitations */}
        {completion_percentage === 100 ? (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2 text-green-700">
              <CheckCircle className="h-5 w-5" />
              <p className="text-sm font-medium">
                Félicitations ! Votre profil est maintenant complet.
              </p>
            </div>
          </div>
        ) : missing_sections.length > 0 ? (
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center space-x-2 text-orange-700">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">
                <span className="font-medium">
                  {missing_sections.length} section{missing_sections.length > 1 ? 's' : ''} restante{missing_sections.length > 1 ? 's' : ''}
                </span> pour compléter votre profil.
              </p>
            </div>
          </div>
        ) : null}

        {/* Bouton de rafraîchissement */}
        <div className="pt-2 border-t border-gray-100">
          <Button
            onClick={() => {
              loadCompletionData();
              onRefresh?.();
            }}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Actualiser
          </Button>
        </div>
      </div>
    </Card>
  );
};
