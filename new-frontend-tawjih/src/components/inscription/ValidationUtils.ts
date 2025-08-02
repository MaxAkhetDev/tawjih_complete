/**
 * Utilitaires de validation pour le formulaire d'inscription
 */

import { Etudiant, ParentInfo, TuteurInfo, BaccalaureatFormInfo, SupplementaryFormInfo } from '../../models/Etudiant';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Valide les informations personnelles
 */
export const validatePersonalInfo = (data: Partial<Etudiant>): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Champs obligatoires
  if (!data.nom?.trim()) {
    errors.push('Le nom est obligatoire');
  }
  if (!data.prenom?.trim()) {
    errors.push('Le prénom est obligatoire');
  }
  if (!data.cin?.trim()) {
    errors.push('La CIN est obligatoire');
  }
  if (!data.email?.trim()) {
    errors.push('L\'email est obligatoire');
  }
  if (!data.tel?.trim()) {
    errors.push('Le téléphone est obligatoire');
  }

  // Validations spécifiques
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Format d\'email invalide');
  }
  
  if (data.cin && data.cin.length !== 8 && data.cin.length !== 7) {
    warnings.push('La CIN doit contenir 7 ou 8 caractères');
  }

  if (data.tel && !/^[0-9+\-\s()]+$/.test(data.tel)) {
    errors.push('Format de téléphone invalide');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Valide les informations des parents
 */
export const validateParentInfo = (data: Partial<ParentInfo>): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Père
  if (data.pere_vivant !== false) {
    if (!data.nom_pere?.trim()) {
      errors.push('Le nom du père est obligatoire');
    }
    if (!data.prenom_pere?.trim()) {
      errors.push('Le prénom du père est obligatoire');
    }
  }

  // Mère
  if (data.mere_vivant !== false) {
    if (!data.nom_mere?.trim()) {
      errors.push('Le nom de la mère est obligatoire');
    }
    if (!data.prenom_mere?.trim()) {
      errors.push('Le prénom de la mère est obligatoire');
    }
  }

  // Validation des nombres
  if (data.nombre_freres !== undefined && data.nombre_freres < 0) {
    errors.push('Le nombre de frères ne peut pas être négatif');
  }
  if (data.nombre_soeurs !== undefined && data.nombre_soeurs < 0) {
    errors.push('Le nombre de sœurs ne peut pas être négatif');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Valide les informations du tuteur
 */
export const validateTuteurInfo = (data: Partial<TuteurInfo>): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data.tuteur_nom?.trim()) {
    errors.push('Le nom du tuteur est obligatoire');
  }
  if (!data.tuteur_prenom?.trim()) {
    errors.push('Le prénom du tuteur est obligatoire');
  }
  if (!data.tuteur_tel?.trim()) {
    errors.push('Le téléphone du tuteur est obligatoire');
  }
  if (!data.tuteur_relation?.trim()) {
    errors.push('La relation avec le tuteur est obligatoire');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Valide les informations du baccalauréat
 */
export const validateBaccalaureatInfo = (data: Partial<BaccalaureatFormInfo>): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data.filiere_1bac?.trim()) {
    errors.push('La filière de 1ère année bac est obligatoire');
  }
  if (!data.filiere_2bac?.trim()) {
    errors.push('La filière de 2ème année bac est obligatoire');
  }

  // Validation des moyennes
  if (data.moy_regional !== null && data.moy_regional !== undefined) {
    if (data.moy_regional < 0 || data.moy_regional > 20) {
      errors.push('La moyenne régionale doit être entre 0 et 20');
    }
  }

  if (data.moy_general_cc_1bac !== null && data.moy_general_cc_1bac !== undefined) {
    if (data.moy_general_cc_1bac < 0 || data.moy_general_cc_1bac > 20) {
      errors.push('La moyenne générale doit être entre 0 et 20');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Valide les informations supplémentaires
 */
export const validateSupplementaryInfo = (data: Partial<SupplementaryFormInfo>): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data.motivation?.trim()) {
    errors.push('La lettre de motivation est obligatoire');
  } else if (data.motivation.length < 50) {
    warnings.push('La lettre de motivation pourrait être plus détaillée (minimum 50 caractères)');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Valide toutes les données d'inscription
 */
export const validateAllInscriptionData = (data: {
  personalInfo: Partial<Etudiant>;
  parentInfo: Partial<ParentInfo>;
  tuteurInfo: Partial<TuteurInfo>;
  baccalaureatInfo: Partial<BaccalaureatFormInfo>;
  supplementaryInfo: Partial<SupplementaryFormInfo>;
}): ValidationResult => {
  const personalValidation = validatePersonalInfo(data.personalInfo);
  const parentValidation = validateParentInfo(data.parentInfo);
  const tuteurValidation = validateTuteurInfo(data.tuteurInfo);
  const baccalaureatValidation = validateBaccalaureatInfo(data.baccalaureatInfo);
  const supplementaryValidation = validateSupplementaryInfo(data.supplementaryInfo);

  const allErrors = [
    ...personalValidation.errors,
    ...parentValidation.errors,
    ...tuteurValidation.errors,
    ...baccalaureatValidation.errors,
    ...supplementaryValidation.errors
  ];

  const allWarnings = [
    ...personalValidation.warnings,
    ...parentValidation.warnings,
    ...tuteurValidation.warnings,
    ...baccalaureatValidation.warnings,
    ...supplementaryValidation.warnings
  ];

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    warnings: allWarnings
  };
};
