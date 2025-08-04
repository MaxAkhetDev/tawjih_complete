// Composant principal du formulaire d'inscription multi-étapes (Version améliorée)
import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { useInscriptionForm } from './useInscriptionForm';
import PersonalInfoStep from './PersonalInfoStep';
import ParentInfoStep from './ParentInfoStep';
import TuteurInfoStep from './TuteurInfoStep';
import BaccalaureatInfoStep from './BaccalaureatInfoStep';
import SupplementaryInfoStep from './SupplementaryInfoStep';
import ConfirmationStep from './ConfirmationStep';

interface InscriptionFormProps {
  onComplete?: () => void;
}

const InscriptionForm: React.FC<InscriptionFormProps> = ({ onComplete }) => {
  const { t } = useTranslation();
  
  const {
    currentStep,
    formData,
    etudiantId,
    errors,
    isSubmitting,
    handleNext,
    handlePrevious,
    handleStepClick,
    handleDataChange,
    isStepCompleted,
    submitInscription,
    clearErrors
  } = useInscriptionForm(onComplete);

  // Définition des étapes avec traduction
  const steps = [
    {
      id: 1,
      title: t('inscription.steps.personal.title', 'Informations personnelles'),
      subtitle: t('inscription.steps.personal.subtitle', 'Vos informations de base'),
      component: 'personal'
    },
    {
      id: 2,
      title: t('inscription.steps.parent.title', 'Informations des parents'),
      subtitle: t('inscription.steps.parent.subtitle', 'Informations sur vos parents'),
      component: 'parent'
    },
    {
      id: 3,
      title: t('inscription.steps.tuteur.title', 'Informations du tuteur'),
      subtitle: t('inscription.steps.tuteur.subtitle', 'Personne de contact (si différente des parents)'),
      component: 'tuteur'
    },
    {
      id: 4,
      title: t('inscription.steps.baccalaureat.title', 'Informations baccalauréat'),
      subtitle: t('inscription.steps.baccalaureat.subtitle', 'Vos résultats du baccalauréat'),
      component: 'baccalaureat'
    },
    {
      id: 5,
      title: t('inscription.steps.supplementary.title', 'Informations supplémentaires'),
      subtitle: t('inscription.steps.supplementary.subtitle', 'Compléter votre profil'),
      component: 'supplementary'
    },
    {
      id: 6,
      title: t('inscription.steps.confirmation.title', 'Confirmation'),
      subtitle: t('inscription.steps.confirmation.subtitle', 'Vérifier et confirmer vos informations'),
      component: 'confirmation'
    }
  ];

  // Rendu de l'icône d'étape
  const getStepIcon = (stepNumber: number) => {
    if (isStepCompleted(stepNumber)) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    } else if (stepNumber === currentStep) {
      return (
        <div className="h-5 w-5 bg-primary rounded-full flex items-center justify-center">
          <div className="h-2 w-2 bg-white rounded-full"></div>
        </div>
      );
    } else {
      return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  // Rendu de l'étape courante
  const renderCurrentStep = () => {
    const commonProps = {
      onNext: handleNext,
      onPrevious: handlePrevious,
      errors: errors
    };

    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            data={formData.personalInfo as any}
            onDataChange={(data) => handleDataChange('personalInfo', data)}
            {...commonProps}
          />
        );
      case 2:
        return (
          <ParentInfoStep
            next={handleNext}
            prev={handlePrevious}
            idEtud={formData.personalInfo?.id || ''}
            loading={isSubmitting}
          />
        );
      case 3:
        return (
          <TuteurInfoStep
            data={formData.tuteurInfo as any}
            onDataChange={(data) => handleDataChange('tuteurInfo', data)}
            {...commonProps}
          />
        );
      case 4:
        return (
          <BaccalaureatInfoStep
            data={formData.baccalaureatInfo as any}
            idEtudiant = {formData.personalInfo?.id || ''}
            onDataChange={(data) => handleDataChange('baccalaureatInfo', data)}
            {...commonProps}
          />
        );
      case 5:
        return (
          <SupplementaryInfoStep
            data={formData.supplementaryInfo as any}
            onDataChange={(data) => handleDataChange('supplementaryInfo', data)}
            {...commonProps}
          />
        );
      case 6:
        return (
          <ConfirmationStep
            data={formData}
            onDataChange={(data) => handleDataChange('confirmation', data)}
            onNext={submitInscription}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Barre de progression */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex flex-col items-center cursor-pointer transition-all duration-200 ${
                step.id <= currentStep + 1 ? 'opacity-100' : 'opacity-50'
              }`}
              onClick={() => handleStepClick(step.id)}
            >
              <div className="flex items-center mb-2">
                {getStepIcon(step.id)}
                <span className={`ml-2 text-sm font-medium ${
                  step.id === currentStep ? 'text-primary' : 
                  isStepCompleted(step.id) ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {step.id}
                </span>
              </div>
              <div className="text-center">
                <p className={`text-xs font-medium ${
                  step.id === currentStep ? 'text-primary' : 
                  isStepCompleted(step.id) ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
                <p className="text-xs text-gray-400">
                  {step.subtitle}
                </p>
              </div>
              
              {/* Ligne de connexion */}
              {index < steps.length - 1 && (
                <div className={`hidden md:block absolute top-2 left-1/2 w-full h-0.5 transform translate-x-6 ${
                  isStepCompleted(step.id + 1) || step.id < currentStep ? 'bg-green-500' : 'bg-gray-300'
                }`} style={{ width: 'calc(100% - 3rem)' }} />
              )}
            </div>
          ))}
        </div>
        
        {/* Barre de progression simplifiée */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Titre de l'étape actuelle */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {steps[currentStep - 1]?.title}
        </h2>
        <p className="text-gray-600 mt-1">
          {steps[currentStep - 1]?.subtitle}
        </p>
      </div>

      {/* Contenu de l'étape */}
      <div className="mb-6">
        {/* Affichage des erreurs globales */}
        {errors.global && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <div className="flex-1">
                <p className="text-red-800 text-sm">
                  <strong>{t('errors.error', 'Erreur')}:</strong> {errors.global}
                </p>
                <button
                  onClick={clearErrors}
                  className="mt-2 text-red-600 hover:text-red-800 text-sm underline"
                >
                  {t('common.dismiss', 'Fermer')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Affichage des erreurs de validation */}
        {Object.keys(errors).length > 0 && !errors.global && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5" />
              <div className="flex-1">
                <p className="text-yellow-800 text-sm font-medium mb-2">
                  {t('errors.validation_errors', 'Veuillez corriger les erreurs suivantes :')}
                </p>
                <ul className="list-disc list-inside text-yellow-700 text-sm">
                  {Object.values(errors).map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
                <button
                  onClick={clearErrors}
                  className="mt-2 text-yellow-600 hover:text-yellow-800 text-sm underline"
                >
                  {t('common.dismiss', 'Fermer')}
                </button>
              </div>
            </div>
          </div>
        )}

        {renderCurrentStep()}
      </div>

      {/* Informations sur l'inscription */}
      {etudiantId && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-blue-500 mr-2" />
            <p className="text-blue-800 text-sm">
              <strong>{t('inscription.id_label', 'ID d\'inscription')}:</strong> {etudiantId} - {t('inscription.auto_save', 'Vos données sont automatiquement sauvegardées.')}
            </p>
          </div>
        </div>
      )}

      {/* Indicateur de soumission */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-3"></div>
              <p className="text-gray-900">
                {t('inscription.submitting', 'Envoi en cours...')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InscriptionForm;
