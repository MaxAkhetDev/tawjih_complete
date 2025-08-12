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
import { fetchBaccalaureatsByEtudiant } from '../store/slices/baccalaureatSlice';

const Inscription: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  
  const { currentStep, etudiantId, personalInfo, parentInfo, tuteurInfo,  supplementaryInfo } = useSelector((state: RootState) => state.inscription);

  // Typage souple pour supporter les deux formats possibles
  type BaccalaureatBackendResponse = { status: boolean; bacnote?: any };
  const currentBaccalaureatRaw = useSelector((state: RootState) => state.baccalaureat.currentBaccalaureat);
  // Initialiser les données du formulaire
  const { etudiantInfo = {} } = useSelector((state: RootState) => state.etudiant);
  const parents = useSelector((state: RootState) => state.parentmp.items);
  // Récupérer les parents à chaque changement d'etudiantId
  useEffect(() => {
    if (etudiantInfo.id) {
      dispatch(fetchParentsByEtudiant(etudiantInfo.id));
    }
  }, [etudiantInfo.id, dispatch]);

  // Charger le baccalauréat existant si l'étudiant existe
  useEffect(() => {
    if (etudiantInfo.id) {
      dispatch(fetchBaccalaureatsByEtudiant(etudiantInfo.id));
    }
  }, [etudiantInfo.id, dispatch]);

  // Récupérer les baccalaureats à chaque changement d'etudiantId


  const [formData, setFormData] = useState<Partial<Etudiant>>(personalInfo || {});
  const [loading, setLoading] = useState(false);
  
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
    console.log("testbc34", etudiantInfo);
    console.log("user?", user)
  }, [etudiantInfo, user]);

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

  const getDefaultBaccalaureatData = () => {
    let bac: any = {};
    if (currentBaccalaureatRaw && typeof currentBaccalaureatRaw === 'object') {
      if ('status' in currentBaccalaureatRaw && 'bacnote' in currentBaccalaureatRaw) {
        // Nouveau format backend
        bac = (currentBaccalaureatRaw as BaccalaureatBackendResponse).bacnote || {};
      } else {
        // Ancien format direct (BaccalaureatNote)
        bac = currentBaccalaureatRaw;
      }
    }
    return {
      id: bac?.id || '',
      etudiant_id: (etudiantInfo?.id ? String(etudiantInfo.id) : ''),
      etab_nom_1bac: bac?.etab_nom_1bac ?? '',
      etab_adresse: bac?.etab_adresse ?? '',
      etab_nom_2bac: bac?.etab_nom_2bac ?? '',
      etab_type: bac?.etab_type ?? 'public',
      filiere_1bac: bac?.filiere_1bac ?? '',
      filiere_2bac: bac?.filiere_2bac ?? '',
      option: bac?.option ?? 'français',
      bac_type: bac?.bac_type ?? 'normal',
      annee_1bac: typeof bac?.annee_1bac === 'number' ? bac.annee_1bac : (bac?.annee_1bac ? Number(bac.annee_1bac) : 0),
      annee_2bac: typeof bac?.annee_2bac === 'number' ? bac.annee_2bac : (bac?.annee_2bac ? Number(bac.annee_2bac) : 0),
      moy_regional: typeof bac?.moy_regional === 'number' ? bac.moy_regional : (bac?.moy_regional ? Number(bac.moy_regional) : 0),
      note_ar_regional: typeof bac?.note_ar_regional === 'number' ? bac.note_ar_regional : (bac?.note_ar_regional ? Number(bac.note_ar_regional) : 0),
      note_fr_regional: typeof bac?.note_fr_regional === 'number' ? bac.note_fr_regional : (bac?.note_fr_regional ? Number(bac.note_fr_regional) : 0),
      moy_general_cc_1bac: typeof bac?.moy_general_cc_1bac === 'number' ? bac.moy_general_cc_1bac : (bac?.moy_general_cc_1bac ? Number(bac.moy_general_cc_1bac) : 0),
      moy_cc_s1_2bac: typeof bac?.moy_cc_s1_2bac === 'number' ? bac.moy_cc_s1_2bac : (bac?.moy_cc_s1_2bac ? Number(bac.moy_cc_s1_2bac) : 0),
      note_cc_math: typeof bac?.note_cc_math === 'number' ? bac.note_cc_math : (bac?.note_cc_math ? Number(bac.note_cc_math) : 0),
      note_cc_pc: typeof bac?.note_cc_pc === 'number' ? bac.note_cc_pc : (bac?.note_cc_pc ? Number(bac.note_cc_pc) : 0),
      note_cc_fr: typeof bac?.note_cc_fr === 'number' ? bac.note_cc_fr : (bac?.note_cc_fr ? Number(bac.note_cc_fr) : 0),
      note_cc_ang: typeof bac?.note_cc_ang === 'number' ? bac.note_cc_ang : (bac?.note_cc_ang ? Number(bac.note_cc_ang) : 0),
      note_cc_sp: typeof bac?.note_cc_sp === 'number' ? bac.note_cc_sp : (bac?.note_cc_sp ? Number(bac.note_cc_sp) : 0),
      // Champs URLs des fichiers
      attestation_bac_url: bac?.attestation_bac_url ?? '',
      attestation_bac_digital_url: bac?.attestation_bac_digital_url ?? '',
      releve_note_national_url: bac?.releve_note_national_url ?? '',
      releve_note_regional_url: bac?.releve_note_regional_url ?? '',
      releve_note_s1_2bac_url: bac?.releve_note_s1_2bac_url ?? '',
      releve_note_s2_2bac_url: bac?.releve_note_s2_2bac_url ?? '',
      releve_note_s1_1bac_url: bac?.releve_note_s1_1bac_url ?? '',
      releve_note_s2_1bac_url: bac?.releve_note_s2_1bac_url ?? '',
    };
  };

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
        return Boolean(currentBaccalaureatRaw?.etab_nom_1bac && currentBaccalaureatRaw?.annee_1bac);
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
            loading={loading}
            setLoading={setLoading}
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
            loading={loading}
            setLoading={setLoading}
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
            loading={loading}
            setLoading={setLoading}
          />
        );
      case 4:
        return (
          <BaccalaureatInfoStep
            data={getDefaultBaccalaureatData()}
            onDataChange={handleBaccalaureatDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            idEtudiant={etudiantInfo.id || ''}
            errors={{}}
            loading={loading}
            setLoading={setLoading}
          />
        );
      case 5:
        return (
          <SupplementaryInfoStep
            data={getDefaultSupplementaryData()}
            onDataChange={handleSupplementaryDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            loading={loading}
            setLoading={setLoading}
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
            loading={loading}
            setLoading={setLoading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 relative">
      {/* Overlay de chargement */}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-70 flex flex-col items-center justify-center z-50">
          <div className="loader mb-2" style={{ borderTopColor: '#3498db', borderWidth: 4, width: 48, height: 48, borderRadius: '50%', borderStyle: 'solid', borderColor: '#e5e7eb', animation: 'spin 1s linear infinite' }} />
          <span className="text-primary font-semibold">Traitement en cours...</span>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}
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
function fetchBaccalaureatByEtudiant(id: string): any {
  throw new Error('Function not implemented.');
}

