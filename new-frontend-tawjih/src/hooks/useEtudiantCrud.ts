import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminEtudiantCrudApi, CompleteInscriptionData, EtudiantCreateData } from '../services/adminEtudiantCrudApi';
import { EtudiantWithRelations, AdminEtudiantFormData } from '../services/adminEtudiantApi';
import { User } from '../services/userApi';

type CrudMode = 'create' | 'edit' | 'view' | 'list';

interface UseEtudiantCrudOptions {
  mode?: CrudMode;
  etudiantId?: string;
  autoSave?: boolean;
  autoSaveDelay?: number;
}

// Fonction utilitaire pour transformer les données de l'étudiant en données de formulaire
const transformEtudiantToFormData = (etudiant: EtudiantWithRelations): Partial<AdminEtudiantFormData> => {
  const { 
    photo, cin_recto, cin_verso, // Exclure les URLs de fichiers
    offres, parentmps, tuteur, conseiller, baccalaureats, langues, abonnements, // Exclure les relations
    created_at, updated_at, // Exclure les timestamps
    ...formData 
  } = etudiant;
  
  return {
    ...formData,
    // Convertir les nombres en string si nécessaire pour les champs numériques
    taille_poids: typeof formData.taille_poids === 'number' ? formData.taille_poids.toString() : formData.taille_poids,
    taille_longueure: typeof formData.taille_longueure === 'number' ? formData.taille_longueure.toString() : formData.taille_longueure,
    code_postale: typeof formData.code_postale === 'number' ? formData.code_postale.toString() : formData.code_postale,
  };
};

interface UseEtudiantCrudOptions {
  mode?: CrudMode;
  etudiantId?: string;
  autoSave?: boolean;
  autoSaveDelay?: number;
}

interface UseEtudiantCrudReturn {
  // État
  mode: CrudMode;
  loading: boolean;
  saving: boolean;
  etudiant: EtudiantWithRelations | null;
  error: string | null;
  success: string | null;
  isDirty: boolean;
  
  // Données
  personalData: Partial<AdminEtudiantFormData>;
  parentData: any;
  tuteurData: any;
  baccalaureatData: any;
  supplementaryData: any;
  
  // Actions principales
  setMode: (mode: CrudMode, etudiantId?: string) => void;
  loadEtudiant: (id: string) => Promise<void>;
  saveEtudiant: (data?: CompleteInscriptionData) => Promise<boolean>;
  createSimpleEtudiant: (data: EtudiantCreateData) => Promise<{ success: boolean; user?: User; message: string }>;
  deleteEtudiant: (id?: string) => Promise<boolean>;
  resetForm: () => void;
  
  // Gestion des données par étape
  updatePersonalData: (data: Partial<AdminEtudiantFormData>) => void;
  updateParentData: (data: any) => void;
  updateTuteurData: (data: any) => void;
  updateBaccalaureatData: (data: any) => void;
  updateSupplementaryData: (data: any) => void;
  
  // Validation
  validate: () => Promise<{
    isValid: boolean;
    missingFields: string[];
    warnings: string[];
    completionPercentage: number;
  }>;
  
  // Utilitaires
  clearMessages: () => void;
  isStepCompleted: (step: number) => boolean;
  getStepCompletionStatus: () => boolean[];
}

export const useEtudiantCrud = (options: UseEtudiantCrudOptions = {}): UseEtudiantCrudReturn => {
  const navigate = useNavigate();
  
  // État principal
  const [mode, setModeState] = useState<CrudMode>(options.mode || 'list');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [etudiant, setEtudiant] = useState<EtudiantWithRelations | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  
  // Données des formulaires
  const [personalData, setPersonalData] = useState<Partial<AdminEtudiantFormData>>({});
  const [parentData, setParentData] = useState<any>({});
  const [tuteurData, setTuteurData] = useState<any>({});
  const [baccalaureatData, setBaccalaureatData] = useState<any>({});
  const [supplementaryData, setSupplementaryData] = useState<any>({});
  
  // Timer pour l'auto-save
  const [autoSaveTimer, setAutoSaveTimer] = useState<number | null>(null);

  // Charger l'étudiant si ID fourni
  useEffect(() => {
    if (options.etudiantId && (mode === 'edit' || mode === 'view')) {
      loadEtudiant(options.etudiantId);
    }
  }, [options.etudiantId, mode]);

  // Auto-save si activé
  useEffect(() => {
    if (options.autoSave && isDirty && mode !== 'view' && etudiant?.id) {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
      
      const timer = setTimeout(() => {
        saveEtudiant();
      }, options.autoSaveDelay || 3000);
      
      setAutoSaveTimer(timer);
    }
    
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [isDirty, personalData, parentData, tuteurData, baccalaureatData, supplementaryData]);

  // Actions principales
  const setMode = useCallback((newMode: CrudMode, etudiantId?: string) => {
    setModeState(newMode);
    setIsDirty(false);
    clearMessages();
    
    if (newMode === 'create') {
      resetForm();
      navigate('/admin/etudiants/nouveau');
    } else if (newMode === 'list') {
      navigate('/admin/etudiants');
    } else if (etudiantId) {
      navigate(`/admin/etudiants/${newMode}/${etudiantId}`);
      if (newMode === 'edit' || newMode === 'view') {
        loadEtudiant(etudiantId);
      }
    }
  }, [navigate]);

  const loadEtudiant = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await adminEtudiantCrudApi.searchAdvanced({
        searchTerm: id
      });
      
      const etudiantData = result.etudiants.find((e: EtudiantWithRelations) => e.id.toString() === id);
      if (!etudiantData) {
        throw new Error('Étudiant non trouvé');
      }
      
      setEtudiant(etudiantData);
      
      // Charger les données dans les formulaires avec transformation
      setPersonalData(transformEtudiantToFormData(etudiantData));
      
      if (etudiantData.parentmps) {
        setParentData(etudiantData.parentmps);
      }
      
      if (etudiantData.tuteur) {
        setTuteurData(etudiantData.tuteur);
      }
      
      if (etudiantData.baccalaureats && etudiantData.baccalaureats.length > 0) {
        setBaccalaureatData(etudiantData.baccalaureats[0]);
      }
      
      // Les informations supplémentaires peuvent être dans différents champs
      if (etudiantData.langues || etudiantData.abonnements) {
        setSupplementaryData({
          langues: etudiantData.langues,
          abonnements: etudiantData.abonnements
        });
      }
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement de l\'étudiant');
    } finally {
      setLoading(false);
    }
  }, []);

  const saveEtudiant = useCallback(async (data?: CompleteInscriptionData): Promise<boolean> => {
    setSaving(true);
    setError(null);
    
    try {
      const saveData: CompleteInscriptionData = data || {
        personal: personalData,
        parents: Object.keys(parentData).length > 0 ? parentData : undefined,
        tuteur: Object.keys(tuteurData).length > 0 ? tuteurData : undefined,
        baccalaureat: Object.keys(baccalaureatData).length > 0 ? baccalaureatData : undefined,
        supplementary: Object.keys(supplementaryData).length > 0 ? supplementaryData : undefined,
      };

      let result;
      if (mode === 'create' || !etudiant?.id) {
        result = await adminEtudiantCrudApi.createComplete(saveData);
        if (result.status && result.etudiant) {
          setEtudiant(result.etudiant);
          setMode('edit', result.etudiant.id);
        }
      } else {
        result = await adminEtudiantCrudApi.updateComplete(etudiant.id, saveData);
        if (result.status && result.etudiant) {
          setEtudiant(result.etudiant);
        }
      }
      
      if (result.status) {
        setSuccess(result.message);
        setIsDirty(false);
        return true;
      } else {
        setError(result.message);
        return false;
      }
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la sauvegarde');
      return false;
    } finally {
      setSaving(false);
    }
  }, [mode, etudiant?.id, personalData, parentData, tuteurData, baccalaureatData, supplementaryData]);

  const deleteEtudiant = useCallback(async (id?: string): Promise<boolean> => {
    const etudiantId = id || etudiant?.id;
    if (!etudiantId) return false;
    
    setSaving(true);
    setError(null);
    
    try {
      const result = await adminEtudiantCrudApi.deleteComplete(etudiantId);
      
      if (result.status) {
        setSuccess(result.message);
        setMode('list');
        return true;
      } else {
        setError(result.message);
        return false;
      }
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la suppression');
      return false;
    } finally {
      setSaving(false);
    }
  }, [etudiant?.id, setMode]);

  const resetForm = useCallback(() => {
    setEtudiant(null);
    setPersonalData({});
    setParentData({});
    setTuteurData({});
    setBaccalaureatData({});
    setSupplementaryData({});
    setIsDirty(false);
    clearMessages();
  }, []);

  // Gestion des données par étape
  const updatePersonalData = useCallback((data: Partial<AdminEtudiantFormData>) => {
    setPersonalData(prev => ({ ...prev, ...data }));
    setIsDirty(true);
  }, []);

  const updateParentData = useCallback((data: any) => {
    setParentData((prev: any) => ({ ...prev, ...data }));
    setIsDirty(true);
  }, []);

  const updateTuteurData = useCallback((data: any) => {
    setTuteurData((prev: any) => ({ ...prev, ...data }));
    setIsDirty(true);
  }, []);

  const updateBaccalaureatData = useCallback((data: any) => {
    setBaccalaureatData((prev: any) => ({ ...prev, ...data }));
    setIsDirty(true);
  }, []);

  const updateSupplementaryData = useCallback((data: any) => {
    setSupplementaryData((prev: any) => ({ ...prev, ...data }));
    setIsDirty(true);
  }, []);

  // Validation
  const validate = useCallback(async () => {
    if (!etudiant?.id) {
      return {
        isValid: false,
        missingFields: ['Étudiant non créé'],
        warnings: [],
        completionPercentage: 0
      };
    }
    
    const completeData: CompleteInscriptionData = {
      personal: personalData,
      parents: (etudiant as any).parentmps?.[0],
      tuteur: (etudiant as any).tuteur,
      baccalaureat: (etudiant as any).baccalaureats?.[0],
      supplementary: (etudiant as any).supplementary_info
    };

    const validationResult = adminEtudiantCrudApi.validateEtudiantData(completeData);
    
    return {
      isValid: validationResult.isValid,
      missingFields: validationResult.errors,
      warnings: [],
      completionPercentage: validationResult.isValid ? 100 : 50
    };
  }, [etudiant?.id, personalData]);

  // Utilitaires
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const isStepCompleted = useCallback((step: number): boolean => {
    switch (step) {
      case 1:
        return Boolean(personalData.nom && personalData.prenom && personalData.cin && personalData.email);
      case 2:
        return Boolean(parentData.nom_pere || parentData.nom_mere);
      case 3:
        return Boolean(tuteurData.tuteur_nom);
      case 4:
        return Boolean(baccalaureatData.etab_nom_1bac || baccalaureatData.annee_1bac);
      case 5:
        return Boolean(supplementaryData.motivation || Object.keys(supplementaryData).length > 0);
      default:
        return false;
    }
  }, [personalData, parentData, tuteurData, baccalaureatData, supplementaryData]);

  const getStepCompletionStatus = useCallback((): boolean[] => {
    return [1, 2, 3, 4, 5].map(step => isStepCompleted(step));
  }, [isStepCompleted]);

  // Nouvelle méthode pour créer un étudiant simple (utilisateur avec rôle étudiant)
  const createSimpleEtudiant = useCallback(async (data: EtudiantCreateData): Promise<{ success: boolean; user?: User; message: string }> => {
    setSaving(true);
    setError(null);
    
    try {
      const result = await adminEtudiantCrudApi.createEtudiant(data);
      
      if (result.status) {
        setSuccess(result.message);
        return {
          success: true,
          user: result.user,
          message: result.message
        };
      } else {
        setError(result.message);
        return {
          success: false,
          message: result.message
        };
      }
      
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors de la création de l\'étudiant';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setSaving(false);
    }
  }, []);

  return {
    // État
    mode,
    loading,
    saving,
    etudiant,
    error,
    success,
    isDirty,
    
    // Données
    personalData,
    parentData,
    tuteurData,
    baccalaureatData,
    supplementaryData,
    
    // Actions principales
    setMode,
    loadEtudiant,
    saveEtudiant,
    createSimpleEtudiant,
    deleteEtudiant,
    resetForm,
    
    // Gestion des données par étape
    updatePersonalData,
    updateParentData,
    updateTuteurData,
    updateBaccalaureatData,
    updateSupplementaryData,
    
    // Validation
    validate,
    
    // Utilitaires
    clearMessages,
    isStepCompleted,
    getStepCompletionStatus
  };
};

export default useEtudiantCrud;
