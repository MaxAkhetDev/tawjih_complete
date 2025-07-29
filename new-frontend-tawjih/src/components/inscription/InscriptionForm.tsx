import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { RootState, AppDispatch } from '../../store';
import { setCurrentStep, resetInscription } from '../../store/slices/inscriptionSlice';
import { Etudiant, ParentInfo, TuteurInfo, BaccalaureatFormInfo, SupplementaryFormInfo } from '../../models/Etudiant';
import { defaultParentInfo, defaultTuteurInfo, defaultBaccalaureatInfo, defaultSupplementaryInfo } from '../../utils/defaultValues';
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
  const dispatch = useDispatch<AppDispatch>();
  const { currentStep, personalInfo, parentInfo, tuteurInfo, baccalaureatInfo, supplementaryInfo, etudiantId } = useSelector((state: RootState) => state.inscription);

  // États locaux pour les données de chaque étape
  const [formData, setFormData] = useState({
    personalInfo: personalInfo || {} as Partial<Etudiant>,
    parentInfo: parentInfo || defaultParentInfo,
    tuteurInfo: tuteurInfo || defaultTuteurInfo,
    baccalaureatInfo: baccalaureatInfo || defaultBaccalaureatInfo,
    supplementaryInfo: supplementaryInfo || defaultSupplementaryInfo
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const steps = [
    {
      id: 1,
      title: 'Informations personnelles',
      subtitle: 'Vos informations de base',
      component: 'personal'
    },
    {
      id: 2,
      title: 'Informations des parents',
      subtitle: 'Informations sur vos parents',
      component: 'parent'
    },
    {
      id: 3,
      title: 'Informations du tuteur',
      subtitle: 'Personne de contact (si différente des parents)',
      component: 'tuteur'
    },
    {
      id: 4,
      title: 'Informations baccalauréat',
      subtitle: 'Vos résultats du baccalauréat',
      component: 'baccalaureat'
    },
    {
      id: 5,
      title: 'Informations supplémentaires',
      subtitle: 'Compléter votre profil',
      component: 'supplementary'
    },
    {
      id: 6,
      title: 'Confirmation',
      subtitle: 'Vérifier et confirmer vos informations',
      component: 'confirmation'
    }
  ];

  useEffect(() => {
    // Charger les données sauvegardées depuis Redux
    setFormData({
      personalInfo: personalInfo || {},
      parentInfo: parentInfo || defaultParentInfo,
      tuteurInfo: tuteurInfo || defaultTuteurInfo,
      baccalaureatInfo: baccalaureatInfo || defaultBaccalaureatInfo,
      supplementaryInfo: supplementaryInfo || defaultSupplementaryInfo
    });
  }, [personalInfo, parentInfo, tuteurInfo, baccalaureatInfo, supplementaryInfo]);

  const handleNext = () => {
    if (currentStep < steps.length) {
      dispatch(setCurrentStep(currentStep + 1));
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      dispatch(setCurrentStep(currentStep - 1));
    }
  };

  const handleStepClick = (stepNumber: number) => {
    // Permettre la navigation uniquement vers les étapes précédentes ou l'étape suivante directe
    if (stepNumber <= currentStep + 1) {
      dispatch(setCurrentStep(stepNumber));
    }
  };

  const handleDataChange = (stepType: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      [stepType]: data
    }));
  };

  const isStepCompleted = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return Boolean(etudiantId && personalInfo?.nom && personalInfo?.prenom);
      case 2:
        return Boolean(parentInfo?.pere_nom && parentInfo?.mere_nom);
      case 3:
        return Boolean(tuteurInfo?.tuteur_nom);
      case 4:
        return Boolean(baccalaureatInfo?.moyenne_bac);
      case 5:
        return Boolean(supplementaryInfo?.motivation);
      default:
        return false;
    }
  };

  const getStepIcon = (stepNumber: number) => {
    if (isStepCompleted(stepNumber)) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    } else if (stepNumber === currentStep) {
      return <div className="h-5 w-5 bg-primary rounded-full flex items-center justify-center">
        <div className="h-2 w-2 bg-white rounded-full"></div>
      </div>;
    } else {
      return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            data={formData.personalInfo as any}
            onDataChange={(data) => handleDataChange('personalInfo', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      case 2:
        return (
          <ParentInfoStep
            data={formData.parentInfo as any}
            onDataChange={(data) => handleDataChange('parentInfo', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      case 3:
        return (
          <TuteurInfoStep
            data={formData.tuteurInfo as any}
            onDataChange={(data) => handleDataChange('tuteurInfo', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      case 4:
        return (
          <BaccalaureatInfoStep
            data={formData.baccalaureatInfo as any}
            onDataChange={(data) => handleDataChange('baccalaureatInfo', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      case 5:
        return (
          <SupplementaryInfoStep
            data={formData.supplementaryInfo as any}
            onDataChange={(data) => handleDataChange('supplementaryInfo', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        );
      case 6:
        return (
          <ConfirmationStep
            data={formData}
            onDataChange={(data) => handleDataChange('confirmation', data)}
            onNext={handleNext}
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
        {renderCurrentStep()}
      </div>

      {/* Informations sur l'inscription */}
      {etudiantId && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-blue-500 mr-2" />
            <p className="text-blue-800 text-sm">
              <strong>ID d'inscription:</strong> {etudiantId} - Vos données sont automatiquement sauvegardées.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InscriptionForm;
