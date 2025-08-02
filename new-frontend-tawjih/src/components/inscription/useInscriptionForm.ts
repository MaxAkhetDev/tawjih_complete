/**
 * Hook personnalisé pour gérer la logique d'inscription
 */

import { useState, useCallback, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { RootState, AppDispatch } from '../../store/store';
import { 
  setCurrentStep, 
  setPersonalInfo, 
  setParentInfo, 
  setTuteurInfo, 
  setBaccalaureatInfo, 
  setSupplementaryInfo,
  setEtudiantId, 
  fetchEtudiantData
} from '../../store/slices/inscriptionSlice';
import { saveInscription } from '../../services/inscriptionApi';
import { validateAllInscriptionData, ValidationResult } from './ValidationUtils';
import { Etudiant, ParentInfo, TuteurInfo, BaccalaureatFormInfo, SupplementaryFormInfo } from '../../models/Etudiant';

export interface UseInscriptionFormReturn {
  // État
  currentStep: number;
  formData: {
    personalInfo: Partial<Etudiant>;
    parentInfo: Partial<ParentInfo>;
    tuteurInfo: Partial<TuteurInfo>;
    baccalaureatInfo: Partial<BaccalaureatFormInfo>;
    supplementaryInfo: Partial<SupplementaryFormInfo>;
  };
  etudiantId: string | null;
  errors: { [key: string]: string };
  isSubmitting: boolean;
  
  // Actions
  handleNext: () => void;
  handlePrevious: () => void;
  handleStepClick: (stepNumber: number) => void;
  handleDataChange: (stepType: string, data: any) => void;
  isStepCompleted: (stepNumber: number) => boolean;
  validateCurrentStep: () => ValidationResult;
  submitInscription: () => Promise<boolean>;
  clearErrors: () => void;
}

export const useInscriptionForm = (onComplete?: () => void): UseInscriptionFormReturn => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  
  // État Redux
  const { 
    currentStep, 
    personalInfo, 
    parentInfo, 
    tuteurInfo, 
    baccalaureatInfo, 
    supplementaryInfo, 
    etudiantId,
    loading
  } = useSelector((state: RootState) => state.inscription);
  
  // État d'authentification
  const { user } = useSelector((state: RootState) => state.auth);

  // État local
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Chargement initial des données existantes
  useEffect(() => {
    console.log('🔄 useInscriptionForm - Tentative de chargement des données existantes');
    
    if (user?.id && !personalInfo?.nom) {
      console.log('📥 Chargement des données pour utilisateur:', user.id);
      dispatch(fetchEtudiantData(user.id));
    } else if (personalInfo?.nom) {
      console.log('✅ Données déjà présentes dans Redux:', personalInfo);
    } else {
      console.log('❌ Pas d\'utilisateur connecté ou données manquantes');
    }
  }, [user?.id, dispatch, personalInfo?.nom]);

  // Données du formulaire
  const formData = {
    personalInfo: personalInfo || {},
    parentInfo: parentInfo || {},
    tuteurInfo: tuteurInfo || {},
    baccalaureatInfo: baccalaureatInfo || {},
    supplementaryInfo: supplementaryInfo || {}
  };

  // Navigation
  const handleNext = useCallback(() => {
    const validation = validateCurrentStep();
    if (!validation.isValid) {
      const errorMap: { [key: string]: string } = {};
      validation.errors.forEach((error, index) => {
        errorMap[`step_${currentStep}_${index}`] = error;
      });
      setErrors(errorMap);
      return;
    }
    
    if (currentStep < 6) {
      dispatch(setCurrentStep(currentStep + 1));
      setErrors({});
    }
  }, [currentStep, dispatch, t]);

  const handlePrevious = useCallback(() => {
    if (currentStep > 1) {
      dispatch(setCurrentStep(currentStep - 1));
      setErrors({});
    }
  }, [currentStep, dispatch]);

  const handleStepClick = useCallback((stepNumber: number) => {
    if (stepNumber <= currentStep + 1) {
      dispatch(setCurrentStep(stepNumber));
      setErrors({});
    }
  }, [currentStep, dispatch]);

  // Gestion des données
  const handleDataChange = useCallback((stepType: string, data: any) => {
    switch (stepType) {
      case 'personalInfo':
        dispatch(setPersonalInfo(data));
        break;
      case 'parentInfo':
        dispatch(setParentInfo(data));
        break;
      case 'tuteurInfo':
        dispatch(setTuteurInfo(data));
        break;
      case 'baccalaureatInfo':
        dispatch(setBaccalaureatInfo(data));
        break;
      case 'supplementaryInfo':
        dispatch(setSupplementaryInfo(data));
        break;
    }
  }, [dispatch]);

  // Validation
  const isStepCompleted = useCallback((stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1: {
        const nom = personalInfo?.nom || '';
        const prenom = personalInfo?.prenom || '';
        const cin = personalInfo?.cin || '';
        const email = personalInfo?.email || '';
        return Boolean(etudiantId && nom.trim() && prenom.trim() && cin.trim() && email.trim());
      }
      case 2: {
        const nomPere = parentInfo?.nom_pere || '';
        const nomMere = parentInfo?.nom_mere || '';
        return Boolean(nomPere.trim() && nomMere.trim());
      }
      case 3: {
        const tuteurNom = tuteurInfo?.tuteur_nom || '';
        return Boolean(tuteurNom.trim());
      }
      case 4: {
        const moyRegional = baccalaureatInfo?.moy_regional;
        const moyGeneral = baccalaureatInfo?.moy_general_cc_1bac;
        const filiere1bac = baccalaureatInfo?.filiere_1bac || '';
        const filiere2bac = baccalaureatInfo?.filiere_2bac || '';
        return Boolean(
          (typeof moyRegional === 'number' && moyRegional > 0) ||
          (typeof moyGeneral === 'number' && moyGeneral > 0) ||
          (filiere1bac.trim() && filiere2bac.trim())
        );
      }
      case 5: {
        const motivation = supplementaryInfo?.motivation || '';
        return Boolean(motivation.trim());
      }
      default:
        return false;
    }
  }, [personalInfo, parentInfo, tuteurInfo, baccalaureatInfo, supplementaryInfo, etudiantId]);

  const validateCurrentStep = useCallback((): ValidationResult => {
    return validateAllInscriptionData(formData);
  }, [formData]);

  // Soumission
  const submitInscription = useCallback(async (): Promise<boolean> => {
    setIsSubmitting(true);
    setErrors({});

    try {
      const validation = validateAllInscriptionData(formData);
      if (!validation.isValid) {
        const errorMap: { [key: string]: string } = {};
        validation.errors.forEach((error, index) => {
          errorMap[`validation_${index}`] = error;
        });
        setErrors(errorMap);
        return false;
      }

      const response = await saveInscription(formData);
      if (response.success && response.data?.id) {
        dispatch(setEtudiantId(response.data.id));
        if (onComplete) {
          onComplete();
        }
        return true;
      } else {
        setErrors({ 
          global: response.errorMessage || t('errors.save_failed', 'Erreur de sauvegarde. Veuillez réessayer.')
        });
        return false;
      }
    } catch (err: any) {
      console.error('Erreur lors de la soumission:', err);
      setErrors({ 
        global: err?.message || t('errors.network_error', 'Erreur de connexion. Vérifiez votre connexion internet.')
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, dispatch, onComplete, t]);

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  return {
    // État
    currentStep,
    formData,
    etudiantId,
    errors,
    isSubmitting,
    
    // Actions
    handleNext,
    handlePrevious,
    handleStepClick,
    handleDataChange,
    isStepCompleted,
    validateCurrentStep,
    submitInscription,
    clearErrors
  };
};
