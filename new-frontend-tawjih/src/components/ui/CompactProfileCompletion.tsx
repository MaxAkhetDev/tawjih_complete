import React, { useState, useEffect } from 'react';
import { Card } from './card';
import { Button } from './Button';
import { 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  User
} from 'lucide-react';
import { etudiantApi, ProfileCompletionData } from '../../services/etudiantApi';
import { useNavigate } from 'react-router-dom';

interface CompactProfileCompletionProps {
  etudiantId: string;
  onRefresh?: () => void;
}

export const CompactProfileCompletion: React.FC<CompactProfileCompletionProps> = ({ 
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
        setError('Erreur lors du chargement');
      }
    } catch (error: any) {
      console.error('Erreur lors du chargement de la complétude du profil:', error);
      setError('Impossible de charger les données');
    } finally {
      setIsLoading(false);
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

  const handleViewDetails = () => {
    // Navigation vers une page dédiée ou modal avec les détails complets
    navigate('/profil/completion');
  };

  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          <div className="h-2 bg-gray-200 rounded"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </Card>
    );
  }

  if (error || !completionData) {
    return (
      <Card className="p-4 border-red-200 bg-red-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Erreur de chargement</p>
          </div>
          <Button 
            onClick={() => {
              loadCompletionData();
              onRefresh?.();
            }}
            variant="outline"
            size="sm"
            className="text-xs py-1 px-2"
          >
            Réessayer
          </Button>
        </div>
      </Card>
    );
  }

  const { completion_percentage, missing_sections } = completionData;

  return (
    <Card className="p-4 border-orange-200 bg-gradient-to-r from-orange-50 to-white">
      <div className="space-y-3">
        {/* En-tête compact */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-orange-600" />
            <h3 className="text-sm font-semibold text-gray-900">
              Complétude du profil
            </h3>
          </div>
          <span className={`text-lg font-bold ${getCompletionColor(completion_percentage)}`}>
            {completion_percentage}%
          </span>
        </div>

        {/* Barre de progression compacte */}
        <div className="space-y-1">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(completion_percentage)}`}
              style={{ width: `${completion_percentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>
              {completionData.completed_sections}/{completionData.total_sections} sections
            </span>
            {missing_sections.length > 0 && (
              <span className="text-orange-600">
                {missing_sections.length} manquante{missing_sections.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>

        {/* Message et action */}
        <div className="flex items-center justify-between">
          {completion_percentage === 100 ? (
            <div className="flex items-center space-x-1 text-green-700">
              <CheckCircle className="h-4 w-4" />
              <span className="text-xs font-medium">Profil complet !</span>
            </div>
          ) : (
            <span className="text-xs text-gray-600">
              Complétez pour améliorer vos chances
            </span>
          )}
          
          <Button
            onClick={handleViewDetails}
            size="sm"
            variant="outline"
            className="text-xs py-1 px-2 text-orange-600 border-orange-200 hover:bg-orange-50"
          >
            <span>Détails</span>
            <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
