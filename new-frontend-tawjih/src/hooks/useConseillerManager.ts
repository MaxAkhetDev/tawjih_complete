import { useState, useCallback } from 'react';
import { adminEtudiantCrudApi } from '../services/adminEtudiantCrudApi';
import { Conseiller } from '../services/conseillerApi';

interface UseConseillerManagerReturn {
  loading: boolean;
  saving: boolean;
  error: string | null;
  success: string | null;
  
  assignConseiller: (etudiantId: string, conseillerId: string) => Promise<boolean>;
  getConseillerDeEtudiant: (etudiantId: string) => Promise<Conseiller | null>;
  getConseillers: () => Promise<Conseiller[]>;
  clearMessages: () => void;
}

export const useConseillerManager = (): UseConseillerManagerReturn => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const assignConseiller = useCallback(async (etudiantId: string, conseillerId: string): Promise<boolean> => {
    setSaving(true);
    setError(null);
    
    try {
      const result = await adminEtudiantCrudApi.assignConseiller(etudiantId, conseillerId);
      
      if (result.status) {
        setSuccess(result.message);
        return true;
      } else {
        setError(result.message);
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'assignation du conseiller');
      return false;
    } finally {
      setSaving(false);
    }
  }, []);

  const getConseillerDeEtudiant = useCallback(async (etudiantId: string): Promise<Conseiller | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const conseiller = await adminEtudiantCrudApi.getConseillerDeEtudiant(etudiantId);
      return conseiller;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la récupération du conseiller');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getConseillers = useCallback(async (): Promise<Conseiller[]> => {
    setLoading(true);
    setError(null);
    
    try {
      const conseillers = await adminEtudiantCrudApi.getConseillers();
      return conseillers;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la récupération des conseillers');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    saving,
    error,
    success,
    assignConseiller,
    getConseillerDeEtudiant,
    getConseillers,
    clearMessages
  };
};

export default useConseillerManager;
