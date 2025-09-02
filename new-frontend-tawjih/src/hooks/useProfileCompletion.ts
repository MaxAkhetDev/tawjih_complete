import { useState, useEffect, useCallback } from 'react';
import { etudiantApi, ProfileCompletionData } from '../services/etudiantApi';

export const useProfileCompletion = (etudiantId?: string) => {
  const [completionData, setCompletionData] = useState<ProfileCompletionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCompletion = useCallback(async () => {
    if (!etudiantId) return;

    try {
      setIsLoading(true);
      setError(null);
      
      const response = await etudiantApi.getProfileCompletion(etudiantId);
      
      if (response.status) {
        setCompletionData(response.data);
      } else {
        setError(response.message || 'Erreur lors du chargement des données de complétude');
      }
    } catch (error: any) {
      console.error('Erreur lors du chargement de la complétude du profil:', error);
      setError('Impossible de charger les données de complétude');
    } finally {
      setIsLoading(false);
    }
  }, [etudiantId]);

  useEffect(() => {
    if (etudiantId) {
      loadCompletion();
    }
  }, [loadCompletion, etudiantId]);

  const refresh = useCallback(() => {
    if (etudiantId) {
      loadCompletion();
    }
  }, [loadCompletion, etudiantId]);

  return {
    completionData,
    isLoading,
    error,
    refresh,
    percentage: completionData?.completion_percentage || 0,
    isComplete: completionData?.is_complete || false,
    missingSections: completionData?.missing_sections || [],
    sections: completionData?.sections || {}
  };
};
