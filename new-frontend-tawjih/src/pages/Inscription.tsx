import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { RootState, AppDispatch } from '../store';
import { setCurrentStep, setPersonalInfo } from '../store/slices/inscriptionSlice';
import PersonalInfoStep from '../components/inscription/PersonalInfoStep';
import { Etudiant } from '../models/Etudiant';
import { CheckCircle, Circle, AlertCircle, ArrowLeft } from 'lucide-react';

const Inscription: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { currentStep, etudiantId, personalInfo } = useSelector((state: RootState) => state.inscription);

  const [formData, setFormData] = useState<Partial<Etudiant>>(personalInfo || {});
  
  // Vérifier si l'utilisateur vient de la page d'abonnement
  const fromAbonnement = location.state?.from === '/abonnement' || 
                         sessionStorage.getItem('inscription_from') === 'abonnement';

  useEffect(() => {
    // Marquer la source si elle vient de l'abonnement
    if (location.state?.from === '/abonnement') {
      sessionStorage.setItem('inscription_from', 'abonnement');
    }
  }, [location.state]);

  const steps = [
    {
      id: 1,
      title: 'Informations personnelles',
      subtitle: 'Vos informations de base',
      required: true
    },
    {
      id: 2,
      title: 'Informations des parents',
      subtitle: 'Informations sur vos parents',
      required: true
    },
    {
      id: 3,
      title: 'Informations du tuteur',
      subtitle: 'Personne de contact',
      required: true
    },
    {
      id: 4,
      title: 'Informations baccalauréat',
      subtitle: 'Vos résultats du baccalauréat',
      required: true
    },
    {
      id: 5,
      title: 'Informations supplémentaires',
      subtitle: 'Compléter votre profil',
      required: true
    },
    {
      id: 6,
      title: 'Confirmation',
      subtitle: 'Finaliser votre inscription',
      required: false
    }
  ];

  const handleDataChange = (data: Partial<Etudiant>) => {
    setFormData(prevData => ({ ...prevData, ...data }));
    // Sauvegarder aussi dans Redux pour persistance
    dispatch(setPersonalInfo(data));
  };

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
    if (stepNumber <= currentStep) {
      dispatch(setCurrentStep(stepNumber));
    }
  };

  const handleCancel = () => {
    // Nettoyer les intentions d'abonnement si l'utilisateur annule
    sessionStorage.removeItem('subscription_intent');
    sessionStorage.removeItem('inscription_from');
    
    navigate('/dashboard');
  };

  const handleComplete = () => {
    // Marquer l'inscription comme complète
    // TODO: Mettre à jour le statut dans l'API
    
    // Vérifier si l'utilisateur venait d'un processus d'abonnement
    const subscriptionIntent = sessionStorage.getItem('subscription_intent');
    
    if (subscriptionIntent === 'true') {
      // Nettoyer le sessionStorage
      sessionStorage.removeItem('subscription_intent');
      // Rediriger vers la page d'abonnement
      navigate('/abonnement', { 
        state: { 
          message: 'Félicitations ! Votre inscription est maintenant complète. Vous pouvez choisir votre abonnement.',
          type: 'success'
        }
      });
    } else {
      // Afficher un message de félicitations et rediriger vers le dashboard
      alert('Félicitations ! Vous avez finalisé toutes vos informations.');
      navigate('/dashboard');
    }
  };

  const isStepCompleted = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return Boolean(etudiantId && personalInfo?.nom && personalInfo?.prenom);
      case 2:
      case 3:
      case 4:
      case 5:
        return false; // À implémenter avec les vraies données
      default:
        return false;
    }
  };

  const getStepIcon = (stepNumber: number) => {
    if (isStepCompleted(stepNumber)) {
      return <CheckCircle className="h-6 w-6 text-green-500" />;
    } else if (stepNumber === currentStep) {
      return (
        <div className="h-6 w-6 bg-primary rounded-full flex items-center justify-center">
          <div className="h-3 w-3 bg-white rounded-full"></div>
        </div>
      );
    } else {
      return <Circle className="h-6 w-6 text-gray-400" />;
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            data={formData}
            onDataChange={handleDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={{}}
          />
        );
      case 2:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Informations des parents</h3>
            <p className="text-gray-600 mb-6">Cette étape sera bientôt disponible.</p>
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Précédent
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600"
              >
                Suivant
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Informations du tuteur</h3>
            <p className="text-gray-600 mb-6">Cette étape sera bientôt disponible.</p>
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Précédent
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600"
              >
                Suivant
              </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Informations baccalauréat</h3>
            <p className="text-gray-600 mb-6">Cette étape sera bientôt disponible.</p>
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Précédent
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600"
              >
                Suivant
              </button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Informations supplémentaires</h3>
            <p className="text-gray-600 mb-6">Cette étape sera bientôt disponible.</p>
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Précédent
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600"
              >
                Suivant
              </button>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Confirmation de votre inscription</h3>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                <div>
                  <h4 className="text-lg font-semibold text-green-800">Inscription complétée !</h4>
                  <p className="text-green-700">Toutes vos informations ont été enregistrées avec succès.</p>
                </div>
              </div>
              
              {etudiantId && (
                <p className="text-sm text-green-600">
                  <strong>ID d'inscription :</strong> {etudiantId}
                </p>
              )}
            </div>

            {fromAbonnement ? (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2" />
                  <p className="text-blue-800 text-sm">
                    Vous allez être redirigé vers la page d'abonnement pour choisir votre forfait.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2" />
                  <p className="text-blue-800 text-sm">
                    Vos informations d'inscription sont maintenant complètes !
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Précédent
              </button>
              <button
                onClick={handleComplete}
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                {fromAbonnement ? 'Continuer vers l\'abonnement' : 'Terminer'}
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* En-tête avec contexte */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {fromAbonnement ? 'Complétez votre inscription' : 'Mon inscription'}
            </h1>
            <p className="text-gray-600 mt-1">
              {fromAbonnement 
                ? 'Vous devez compléter votre inscription avant de pouvoir souscrire à un abonnement.'
                : 'Remplissez toutes les informations requises pour finaliser votre profil.'
              }
            </p>
          </div>
          
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {fromAbonnement ? 'Retour à l\'abonnement' : 'Retour au dashboard'}
          </button>
        </div>
        
        {fromAbonnement && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-yellow-500 mr-2" />
              <p className="text-yellow-800 text-sm">
                Pour pouvoir souscrire à un abonnement, vous devez d'abord compléter votre inscription.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Barre de progression */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`flex flex-col items-center cursor-pointer transition-all duration-200 ${
                step.id <= currentStep ? 'opacity-100' : 'opacity-50'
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
              <div className="text-center max-w-24">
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
            </div>
          ))}
        </div>
        
        {/* Barre de progression */}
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
          Étape {currentStep} sur {steps.length} - {steps[currentStep - 1]?.subtitle}
        </p>
      </div>

      {/* Contenu de l'étape */}
      <div className="mb-6">
        {renderCurrentStep()}
      </div>

      {/* Informations sur l'inscription */}
      {etudiantId && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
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

export default Inscription;
