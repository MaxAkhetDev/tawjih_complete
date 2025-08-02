import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { setCurrentStep, setPersonalInfo, setParentInfo, setTuteurInfo, setBaccalaureatInfo, setSupplementaryInfo } from '../store/slices/inscriptionSlice';
import PersonalInfoStep from '../components/inscription/PersonalInfoStep';
import ParentInfoStep from '../components/inscription/ParentInfoStep';
import TuteurInfoStep from '../components/inscription/TuteurInfoStep';
import BaccalaureatInfoStep from '../components/inscription/BaccalaureatInfoStep';
import SupplementaryInfoStep from '../components/inscription/SupplementaryInfoStep';
import ConfirmationStep from '../components/inscription/ConfirmationStep';
import { Etudiant } from '../models/Etudiant';
import { CheckCircle, Circle, AlertCircle, ArrowLeft } from 'lucide-react';
import { getEtudiantByUser } from '../store/slices/etudiantSlice';
import { fetchParentsByEtudiant } from '../store/slices/parentmpSlice';

const Inscription: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  
  const { currentStep, etudiantId, personalInfo, parentInfo, tuteurInfo, baccalaureatInfo, supplementaryInfo } = useSelector((state: RootState) => state.inscription);

  // Initialiser les données du formulaire
  const { etudiantInfo } = useSelector((state: RootState) => state.etudiant);
  const parents = useSelector((state: RootState) => state.parentmp.items);
  // Récupérer les parents à chaque changement d'etudiantId
  useEffect(() => {
    if (etudiantInfo.id) {
      dispatch(fetchParentsByEtudiant(etudiantInfo.id));
    }
  }, [etudiantInfo.id, dispatch]);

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

  useEffect(() => {
  if (user?.id) {
    dispatch(getEtudiantByUser(user.id));
  }
}, [user, dispatch]);

  useEffect(() => {
    // Initialiser l'étape actuelle si elle n'est pas définie
    console.log("test", parents);
  }, [parents]);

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

  const handleParentDataChange = (data: any) => {
    dispatch(setParentInfo(data));
  };

  const handleTuteurDataChange = (data: any) => {
    dispatch(setTuteurInfo(data));
  };

  const handleBaccalaureatDataChange = (data: any) => {
    dispatch(setBaccalaureatInfo(data));
  };

  const handleSupplementaryDataChange = (data: any) => {
    dispatch(setSupplementaryInfo(data));
  };



  // Fonctions pour obtenir les données par défaut
  const getDefaultParentData = () => ({
    pere_vivant: parentInfo?.pere_vivant ?? true,
    mere_vivant: parentInfo?.mere_vivant ?? true,
    nom_pere: parentInfo?.nom_pere ?? '',
    nom_ar_pere: parentInfo?.nom_ar_pere ?? '',
    prenom_pere: parentInfo?.prenom_pere ?? '',
    prenom_ar_pere: parentInfo?.prenom_ar_pere ?? '',
    cin_pere: parentInfo?.cin_pere ?? '',
    date_naiss_pere: parentInfo?.date_naiss_pere ?? '',
    profession_pere: parentInfo?.profession_pere ?? '',
    profession_ar_pere: parentInfo?.profession_ar_pere ?? '',
    lieu_travail_pere: parentInfo?.lieu_travail_pere ?? '',
    lieu_ar_pere: parentInfo?.lieu_ar_pere ?? '',
    tel_pere: parentInfo?.tel_pere ?? '',
    email_pere: parentInfo?.email_pere ?? '',
    nom_mere: parentInfo?.nom_mere ?? '',
    nom_ar_mere: parentInfo?.nom_ar_mere ?? '',
    prenom_mere: parentInfo?.prenom_mere ?? '',
    prenom_ar_mere: parentInfo?.prenom_ar_mere ?? '',
    cin_mere: parentInfo?.cin_mere ?? '',
    date_naiss_mere: parentInfo?.date_naiss_mere ?? '',
    profession_mere: parentInfo?.profession_mere ?? '',
    profession_ar_mere: parentInfo?.profession_ar_mere ?? '',
    lieu_travail_mere: parentInfo?.lieu_travail_mere ?? '',
    lieu_ar_mere: parentInfo?.lieu_ar_mere ?? '',
    tel_mere: parentInfo?.tel_mere ?? '',
    email_mere: parentInfo?.email_mere ?? '',
  });

  const getDefaultTuteurData = () => ({
    tuteur_nom: tuteurInfo?.tuteur_nom ?? '',
    tuteur_prenom: tuteurInfo?.tuteur_prenom ?? '',
    tuteur_nom_ar: tuteurInfo?.tuteur_nom_ar ?? '',
    tuteur_prenom_ar: tuteurInfo?.tuteur_prenom_ar ?? '',
    tuteur_cin: tuteurInfo?.tuteur_cin ?? '',
    tuteur_tel: tuteurInfo?.tuteur_tel ?? '',
    tuteur_profession: tuteurInfo?.tuteur_profession ?? '',
    tuteur_profession_ar: tuteurInfo?.tuteur_profession_ar ?? '',
    tuteur_lieu_travail: tuteurInfo?.tuteur_lieu_travail ?? '',
    tuteur_lieu_travail_ar: tuteurInfo?.tuteur_lieu_travail_ar ?? '',
    tuteur_date_naissance: tuteurInfo?.tuteur_date_naissance ?? '',
    tuteur_relation: tuteurInfo?.tuteur_relation ?? '',
    tuteur_email: tuteurInfo?.tuteur_email ?? ''
  });

  const getDefaultBaccalaureatData = () => ({
    annee_1bac: baccalaureatInfo?.annee_1bac ?? null,
    annee_2bac: baccalaureatInfo?.annee_2bac ?? null,
    filiere_1bac: baccalaureatInfo?.filiere_1bac ?? '',
    filiere_2bac: baccalaureatInfo?.filiere_2bac ?? '',
    etab_nom_1bac: baccalaureatInfo?.etab_nom_1bac ?? '',
    etab_nom_2bac: baccalaureatInfo?.etab_nom_2bac ?? '',
    etab_adresse: baccalaureatInfo?.etab_adresse ?? '',
    etab_type: baccalaureatInfo?.etab_type ?? 'public',
    option: baccalaureatInfo?.option ?? 'français',
    bac_type: baccalaureatInfo?.bac_type ?? 'normal',
    moy_regional: baccalaureatInfo?.moy_regional ?? null,
    moy_general_cc_1bac: baccalaureatInfo?.moy_general_cc_1bac ?? null,
    moy_cc_s1_2bac: baccalaureatInfo?.moy_cc_s1_2bac ?? null,
    note_ar_regional: baccalaureatInfo?.note_ar_regional ?? null,
    note_fr_regional: baccalaureatInfo?.note_fr_regional ?? null,
    note_cc_math: baccalaureatInfo?.note_cc_math ?? null,
    note_cc_pc: baccalaureatInfo?.note_cc_pc ?? null,
    note_cc_fr: baccalaureatInfo?.note_cc_fr ?? null,
    note_cc_ang: baccalaureatInfo?.note_cc_ang ?? null,
    note_cc_sp: baccalaureatInfo?.note_cc_sp ?? null
  });

  const getDefaultSupplementaryData = () => ({
    motivation: supplementaryInfo?.motivation ?? '',
    type_logement: supplementaryInfo?.type_logement ?? '',
    handicap: supplementaryInfo?.handicap ?? false,
    type_handicap: supplementaryInfo?.type_handicap ?? '',
    boursier: supplementaryInfo?.boursier ?? false,
    type_bourse: supplementaryInfo?.type_bourse ?? '',
    pratique_sport: supplementaryInfo?.pratique_sport ?? false,
    type_sport: supplementaryInfo?.type_sport ?? '',
    niveau_sport: supplementaryInfo?.niveau_sport ?? '',
    activites_extrascolaires: supplementaryInfo?.activites_extrascolaires ?? '',
    besoin_transport: supplementaryInfo?.besoin_transport ?? false,
    type_transport: supplementaryInfo?.type_transport ?? '',
    projet_professionnel: supplementaryInfo?.projet_professionnel ?? '',
    secteur_activite: supplementaryInfo?.secteur_activite ?? '',
    commentaires: supplementaryInfo?.commentaires ?? ''
  });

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

  const isStepCompleted = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return Boolean(etudiantId && personalInfo?.nom && personalInfo?.prenom);
      case 2:
        return Boolean(parentInfo?.nom_pere && parentInfo?.nom_mere);
      case 3:
        return Boolean(tuteurInfo?.tuteur_nom && tuteurInfo?.tuteur_prenom);
      case 4:
        return Boolean(baccalaureatInfo?.etab_nom_1bac && baccalaureatInfo?.annee_1bac);
      case 5:
        return Boolean(supplementaryInfo?.motivation);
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
        // Mapping des parents du backend (Parentmp) vers le formulaire ParentsInfoProps
        let defaultParentValues = undefined;
        if (parents && (parents?.pere || parents?.mere)) {
          const pere = parents.pere;
          const mere = parents.mere;
          defaultParentValues = {
            pere_vivant: pere ? String(pere.parent_vivant) === 'true' : true,
            nom_pere: pere?.nom || '',
            nom_ar_pere: pere?.nom_ar || '',
            prenom_pere: pere?.prenom || '',
            prenom_ar_pere: pere?.prenom_ar || '',
            cin_pere: pere?.cin || '',
            profession_pere: pere?.profession_fr || '',
            profession_ar_pere: pere?.profession_ar || '',
            tel_pere: pere?.tel || '',
            email_pere: pere?.email || '',
            lieu_travail_pere: pere?.lieu_travail_fr || '',
            lieu_ar_pere: pere?.lieu_travail_ar || '',
            date_naiss_pere: pere?.date_naiss || '',
            mere_vivant: mere ? String(mere.parent_vivant) === 'true' : true,
            nom_mere: mere?.nom || '',
            nom_ar_mere: mere?.nom_ar || '',
            prenom_mere: mere?.prenom || '',
            prenom_ar_mere: mere?.prenom_ar || '',
            cin_mere: mere?.cin || '',
            profession_mere: mere?.profession_fr || '',
            profession_ar_mere: mere?.profession_ar || '',
            tel_mere: mere?.tel || '',
            email_mere: mere?.email || '',
            lieu_travail_mere: mere?.lieu_travail_fr || '',
            lieu_ar_mere: mere?.lieu_travail_ar || '',
            date_naiss_mere: mere?.date_naiss || '',
          };
        }
        return (
          <ParentInfoStep
            next={handleNext}
            prev={handlePrevious}
            idEtud={etudiantInfo.id || ''}
            loading={false}
          />
        );
      case 3:
        return (
          <TuteurInfoStep
            data={getDefaultTuteurData()}
            onDataChange={handleTuteurDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={{}}
          />
        );
      case 4:
        return (
          <BaccalaureatInfoStep
            data={getDefaultBaccalaureatData()}
            onDataChange={handleBaccalaureatDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={{}}
          />
        );
      case 5:
        return (
          <SupplementaryInfoStep
            data={getDefaultSupplementaryData()}
            onDataChange={handleSupplementaryDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 6:
        return (
          <ConfirmationStep
            data={{}}
            onDataChange={() => {}}
            onNext={() => {}}
            onPrevious={handlePrevious}
            errors={{}}
          />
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
