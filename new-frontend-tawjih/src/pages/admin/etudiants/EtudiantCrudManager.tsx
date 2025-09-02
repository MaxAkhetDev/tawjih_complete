import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { User, Users, FileText, BookOpen, UserCheck, Edit, Eye, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { NotificationToast } from '../../../components/ui/NotificationToast';

// Services
import { adminEtudiantApi, AdminEtudiantFormData, EtudiantWithRelations } from '../../../services/adminEtudiantApi';
import { adminBaccalaureatApi, adminParentsApi, adminTuteurApi, adminSupplementaryApi } from '../../../services/adminInscriptionApi';

// Components d'inscription réutilisés
import PersonalInfoStep from '../../../components/inscription/PersonalInfoStep';
import ParentInfoStep from '../../../components/inscription/ParentInfoStep';
import TuteurInfoStep from '../../../components/inscription/TuteurInfoStep';
import BaccalaureatInfoStep from '../../../components/inscription/BaccalaureatInfoStep';
import SupplementaryInfoStep from '../../../components/inscription/SupplementaryInfoStep';

interface CrudStep {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  component: string;
  required: boolean;
}

type CrudMode = 'create' | 'edit' | 'view' | 'list';

// Composant wrapper pour le mode lecture seule
const ReadOnlyWrapper: React.FC<{ isReadOnly: boolean; children: React.ReactNode }> = ({ isReadOnly, children }) => {
  if (isReadOnly) {
    return (
      <div className="pointer-events-none opacity-75">
        {children}
        <div className="absolute inset-0 bg-gray-50 bg-opacity-50 flex items-center justify-center">
          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-medium">
            Mode consultation - Lecture seule
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
};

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
    // Les fichiers seront gérés séparément dans l'interface utilisateur
  };
};

const EtudiantCrudManager: React.FC = () => {
  const navigate = useNavigate();
  const { id, mode } = useParams<{ id?: string; mode?: string }>();
  
  // État principal
  const [currentMode, setCurrentMode] = useState<CrudMode>((mode as CrudMode) || 'list');
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [etudiant, setEtudiant] = useState<EtudiantWithRelations | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Données du formulaire par étape
  const [personalData, setPersonalData] = useState<Partial<AdminEtudiantFormData>>({});
  const [parentData, setParentData] = useState<any>({});
  const [tuteurData, setTuteurData] = useState<any>({});
  const [baccalaureatData, setBaccalaureatData] = useState<any>({});
  const [supplementaryData, setSupplementaryData] = useState<any>({});

  // Configuration des étapes CRUD
  const crudSteps: CrudStep[] = [
    {
      id: 1,
      title: 'Informations personnelles',
      subtitle: 'Données de base de l\'étudiant',
      icon: <User className="h-5 w-5" />,
      component: 'PersonalInfoStep',
      required: true
    },
    {
      id: 2,
      title: 'Informations des parents',
      subtitle: 'Père et mère',
      icon: <Users className="h-5 w-5" />,
      component: 'ParentInfoStep',
      required: true
    },
    {
      id: 3,
      title: 'Informations du tuteur',
      subtitle: 'Personne de contact',
      icon: <UserCheck className="h-5 w-5" />,
      component: 'TuteurInfoStep',
      required: false
    },
    {
      id: 4,
      title: 'Baccalauréat',
      subtitle: 'Résultats et documents',
      icon: <BookOpen className="h-5 w-5" />,
      component: 'BaccalaureatInfoStep',
      required: true
    },
    {
      id: 5,
      title: 'Informations supplémentaires',
      subtitle: 'Profil complémentaire',
      icon: <FileText className="h-5 w-5" />,
      component: 'SupplementaryInfoStep',
      required: false
    }
  ];

  // Initialisation basée sur le mode et l'ID
  useEffect(() => {
    if (id && (currentMode === 'edit' || currentMode === 'view')) {
      loadEtudiantData(id);
    }
  }, [id, currentMode]);

  const loadEtudiantData = async (etudiantId: string) => {
    setLoading(true);
    try {
      // Charger les données principales de l'étudiant
      console.log('🔍 Chargement des données pour l\'étudiant:', etudiantId);
      const etudiantData = await adminEtudiantApi.fetchById(etudiantId);
      console.log('📋 Données étudiant reçues:', etudiantData);
      setEtudiant(etudiantData);
      
      // Transformer les données pour le formulaire
      const personalFormData = transformEtudiantToFormData(etudiantData);
      console.log('🔄 Données transformées pour le formulaire:', personalFormData);
      setPersonalData(personalFormData);

      // Charger les données des parents
      try {
        const parentsData = await adminParentsApi.getByEtudiant(etudiantId);
        console.log('👨‍👩‍👧‍👦 Données parents:', parentsData);
        // Extraire les données des parents de la réponse API
        if (parentsData.status && (parentsData.pere || parentsData.mere)) {
          setParentData({
            pere: parentsData.pere || {},
            mere: parentsData.mere || {}
          });
        } else {
          setParentData({});
        }
      } catch (err) {
        console.log('⚠️ Pas de données parents trouvées:', err);
        setParentData({});
      }

      // Charger les données du tuteur
      try {
        const tuteurDataResult = await adminTuteurApi.getByEtudiant(etudiantId);
        console.log('👤 Données tuteur:', tuteurDataResult);
        // Extraire les données du tuteur de la réponse API
        if (tuteurDataResult.status && tuteurDataResult.tuteur) {
          setTuteurData(tuteurDataResult.tuteur);
        } else {
          setTuteurData({});
        }
      } catch (err) {
        console.log('⚠️ Pas de données tuteur trouvées:', err);
        setTuteurData({});
      }

      // Charger les données du baccalauréat
      try {
        const baccalaureatDataResult = await adminBaccalaureatApi.getByEtudiant(etudiantId);
        console.log('🎓 Données baccalauréat:', baccalaureatDataResult);
        // Extraire les données du baccalauréat de la réponse API
        if (baccalaureatDataResult.status && baccalaureatDataResult.bacnote) {
          setBaccalaureatData(baccalaureatDataResult.bacnote);
        } else {
          setBaccalaureatData({});
        }
      } catch (err) {
        console.log('⚠️ Pas de données baccalauréat trouvées:', err);
        setBaccalaureatData({});
      }

      // Charger les données supplémentaires
      try {
        const supplementaryDataResult = await adminSupplementaryApi.getByEtudiant(etudiantId);
        console.log('📄 Données supplémentaires:', supplementaryDataResult);
        // Extraire les données supplémentaires de la réponse API
        if (supplementaryDataResult.status && supplementaryDataResult.supinfo) {
          setSupplementaryData(supplementaryDataResult.supinfo);
        } else {
          setSupplementaryData({});
        }
      } catch (err) {
        console.log('⚠️ Pas de données supplémentaires trouvées:', err);
        setSupplementaryData({});
      }

    } catch (error: any) {
      console.error('❌ Erreur lors du chargement:', error);
      setNotification({
        type: 'error',
        message: 'Erreur lors du chargement des données'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleModeChange = (newMode: CrudMode, etudiantId?: string) => {
    setCurrentMode(newMode);
    setCurrentStep(1);
    
    if (newMode === 'list') {
      navigate('/admin/etudiants');
    } else if (newMode === 'create') {
      navigate('/admin/etudiants/nouveau');
      // Réinitialiser les données
      setPersonalData({});
      setParentData({});
      setTuteurData({});
      setBaccalaureatData({});
      setSupplementaryData({});
      setEtudiant(null);
    } else if (etudiantId) {
      navigate(`/admin/etudiants/${newMode}/${etudiantId}`);
    }
  };

  const handleStepChange = (stepNumber: number) => {
    setCurrentStep(stepNumber);
  };

  const handleNext = () => {
    if (currentStep < crudSteps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePersonalDataChange = async (data: any) => {
    setPersonalData(prev => ({ ...prev, ...data }));
    
    // Si en mode création et que nous avons les données de base, créer l'étudiant
    if (currentMode === 'create' && data.nom && data.prenom && data.cin && data.email) {
      try {
        setLoading(true);
        const result = await adminEtudiantApi.create(data as AdminEtudiantFormData);
        
        if (result.status && result.etudiant) {
          setEtudiant(result.etudiant);
          setNotification({
            type: 'success',
            message: 'Étudiant créé avec succès. Vous pouvez maintenant compléter les autres informations.'
          });
          // Passer en mode édition
          setCurrentMode('edit');
          navigate(`/admin/etudiants/edit/${result.etudiant.id}`);
        }
      } catch (error: any) {
        console.error('Erreur lors de la création:', error);
        setNotification({
          type: 'error',
          message: error.response?.data?.message || 'Erreur lors de la création de l\'étudiant'
        });
      } finally {
        setLoading(false);
      }
    }
    // Si en mode édition, mettre à jour
    else if (currentMode === 'edit' && etudiant?.id) {
      try {
        setLoading(true);
        await adminEtudiantApi.update(etudiant.id, data);
        setNotification({
          type: 'success',
          message: 'Informations personnelles mises à jour'
        });
      } catch (error: any) {
        console.error('Erreur lors de la mise à jour:', error);
        setNotification({
          type: 'error',
          message: 'Erreur lors de la mise à jour'
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const isStepCompleted = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return Boolean(personalData.nom && personalData.prenom && personalData.cin);
      case 2:
        return Boolean(parentData.nom_pere || parentData.nom_mere);
      case 3:
        return Boolean(tuteurData.tuteur_nom);
      case 4:
        return Boolean(baccalaureatData.etab_nom_1bac);
      case 5:
        return Boolean(supplementaryData.motivation);
      default:
        return false;
    }
  };

  const getStepIcon = (step: CrudStep) => {
    if (isStepCompleted(step.id)) {
      return <div className="text-green-500">{step.icon}</div>;
    } else if (step.id === currentStep) {
      return <div className="text-blue-500">{step.icon}</div>;
    } else {
      return <div className="text-gray-400">{step.icon}</div>;
    }
  };

  const renderStepContent = () => {
    const currentStepConfig = crudSteps[currentStep - 1];
    const isReadOnly = currentMode === 'view';

    switch (currentStepConfig.component) {
      case 'PersonalInfoStep':
        return (
          <PersonalInfoStep
            data={personalData}
            onDataChange={isReadOnly ? () => {} : handlePersonalDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={{}}
            loading={loading}
            setLoading={setLoading}
          />
        );
      
      case 'ParentInfoStep':
        return (
          <ParentInfoStep
            next={handleNext}
            prev={handlePrevious}
            idEtud={etudiant?.id || ''}
            loading={loading}
            setLoading={setLoading}
          />
        );
      
      case 'TuteurInfoStep':
        return (
          <TuteurInfoStep
            data={tuteurData}
            onDataChange={isReadOnly ? () => {} : (data: any) => setTuteurData(data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={{}}
            loading={loading}
            setLoading={setLoading}
          />
        );
      
      case 'BaccalaureatInfoStep':
        return (
          <BaccalaureatInfoStep
            data={baccalaureatData}
            onDataChange={isReadOnly ? () => {} : (data: any) => setBaccalaureatData(data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            idEtudiant={etudiant?.id || ''}
            errors={{}}
            loading={loading}
            setLoading={setLoading}
          />
        );
      
      case 'SupplementaryInfoStep':
        return (
          <SupplementaryInfoStep
            data={supplementaryData}
            onDataChange={isReadOnly ? () => {} : (data: any) => setSupplementaryData(data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
            loading={loading}
            setLoading={setLoading}
          />
        );
      
      default:
        return <div>Étape non trouvée</div>;
    }
  };

  const getModeTitle = () => {
    switch (currentMode) {
      case 'create':
        return 'Créer un nouvel étudiant';
      case 'edit':
        return `Modifier l'étudiant ${etudiant?.prenom} ${etudiant?.nom}`;
      case 'view':
        return `Consulter l'étudiant ${etudiant?.prenom} ${etudiant?.nom}`;
      default:
        return 'Gestion des étudiants';
    }
  };

  // Effet pour gérer la redirection vers la liste
  useEffect(() => {
    if (currentMode === 'list') {
      navigate('/admin/etudiants');
    }
  }, [currentMode, navigate]);

  if (currentMode === 'list') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay de chargement */}
      {loading && (
        <div className="fixed inset-0 bg-white bg-opacity-70 flex flex-col items-center justify-center z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="text-blue-600 font-semibold mt-2">Traitement en cours...</span>
        </div>
      )}

      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* En-tête */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{getModeTitle()}</h1>
              <p className="text-gray-600 mt-2">
                {currentMode === 'create' && 'Remplissez les informations pour créer un nouveau profil étudiant'}
                {currentMode === 'edit' && 'Modifiez les informations de l\'étudiant'}
                {currentMode === 'view' && 'Consultez les informations complètes de l\'étudiant'}
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleModeChange('list')}
                className="flex items-center gap-2"
              >
                <ArrowLeft size={18} />
                Retour à la liste
              </Button>
              
              {currentMode === 'view' && etudiant && (
                <Button 
                  onClick={() => handleModeChange('edit', etudiant.id)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                >
                  <Edit size={18} />
                  Modifier
                </Button>
              )}
              
              {currentMode === 'edit' && etudiant && (
                <Button 
                  onClick={() => handleModeChange('view', etudiant.id)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Eye size={18} />
                  Consulter
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Navigation des étapes */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Progression</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {crudSteps.map((step, index) => (
                <div
                  key={step.id}
                  className={`flex items-center cursor-pointer transition-all duration-200 p-3 rounded-lg border ${
                    step.id === currentStep 
                      ? 'bg-blue-50 border-blue-200' 
                      : isStepCompleted(step.id) 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                  onClick={() => handleStepChange(step.id)}
                >
                  <div className="flex items-center gap-3">
                    {getStepIcon(step)}
                    <div>
                      <p className={`font-medium text-sm ${
                        step.id === currentStep ? 'text-blue-700' : 
                        isStepCompleted(step.id) ? 'text-green-700' : 'text-gray-700'
                      }`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-500">{step.subtitle}</p>
                    </div>
                  </div>
                  {index < crudSteps.length - 1 && (
                    <div className="ml-4 w-8 h-0.5 bg-gray-300"></div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Barre de progression */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep - 1) / (crudSteps.length - 1)) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contenu de l'étape actuelle */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getStepIcon(crudSteps[currentStep - 1])}
              {crudSteps[currentStep - 1].title}
              {currentMode === 'view' && (
                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  Mode consultation
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <ReadOnlyWrapper isReadOnly={currentMode === 'view'}>
              {renderStepContent()}
            </ReadOnlyWrapper>
          </CardContent>
        </Card>

        {/* Informations sur l'étudiant (si créé) */}
        {etudiant && (
          <Card className="mt-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-blue-600">
                <User className="h-5 w-5" />
                <p className="text-sm">
                  <strong>Étudiant :</strong> {etudiant.prenom} {etudiant.nom} (ID: {etudiant.id})
                  <span className="ml-4"><strong>CIN :</strong> {etudiant.cin}</span>
                  <span className="ml-4"><strong>Email :</strong> {etudiant.email}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notifications */}
        {notification && (
          <NotificationToast
            type={notification.type}
            message={notification.message}
            title={notification.type === 'success' ? 'Succès' : 'Erreur'}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </div>
  );
};

export default EtudiantCrudManager;
