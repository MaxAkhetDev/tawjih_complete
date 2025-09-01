import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Building2, 
  MapPin, 
  BookOpen,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import type { RootState } from '../../../store/store';
import { candidatureApi } from '../../../services/candidatureApi';
import api from '../../../services/api';
import { Button } from '../../../components/ui/Button';

interface User {
  id: number;
  email?: string;
  name?: string;
  role?: string;
  [key: string]: any;
}

interface Etudiant {
  id: number;
  user_id: number;
  nom?: string;
  prenom?: string;
  [key: string]: any;
}

interface Option {
  id: number;
  ville: { nom_fr: string; nom_ar: string };
  universite: { nom_fr: string; nom_ar: string };
  branche: { nom_fr: string; nom_ar: string };
}

interface Candidature {
  id: number;
  etudiant_id: number;
  option_id: number;
  date_c: string;
  ordre_c: number;
  status: 'En attente' | 'Approuvé' | 'Rejeté';
  option: Option;
}

const MesCandidatures: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth) as { user: User | null };
  
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [availableOptions, setAvailableOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [draggedItem, setDraggedItem] = useState<number | null>(null);
  const [etudiantId, setEtudiantId] = useState<number | null>(null);

  // Charger les données
  useEffect(() => {
    if (user && user.id) {
      loadEtudiantId();
    }
  }, [user]);

  useEffect(() => {
    if (etudiantId) {
      loadCandidatures();
      loadAvailableOptions();
    }
  }, [etudiantId]);

  // Récupérer l'ID de l'étudiant correspondant à l'utilisateur
  const loadEtudiantId = async () => {
    if (!user || !user.id) {
      console.error('❌ Utilisateur non connecté ou sans ID');
      return;
    }
    
    try {
      console.log('🔄 Récupération de l\'ID étudiant pour l\'utilisateur:', user.id);
      const response = await api.get(`/api/v1/user/etudiants/${user.id}`);
      const etudiant = response.data as Etudiant;
      console.log('👤 Étudiant trouvé:', etudiant);
      
      if (etudiant && etudiant.id) {
        setEtudiantId(etudiant.id);
        console.log('✅ ID Étudiant défini:', etudiant.id);
      } else {
        console.error('❌ Pas d\'ID étudiant trouvé dans la réponse');
        throw new Error('ID étudiant introuvable');
      }
    } catch (error: any) {
      console.error('❌ Erreur lors de la récupération de l\'étudiant:', error);
      console.error('❌ Status:', error.response?.status);
      console.error('❌ Data:', error.response?.data);
      
      // Tentative avec une autre méthode si la première échoue
      try {
        console.log('🔄 Tentative avec la route alternative...');
        const response = await api.get(`/api/v1/etudiants`);
        const etudiants = response.data as Etudiant[];
        const monEtudiant = etudiants.find((etudiant: Etudiant) => etudiant.user_id === user.id);
        
        if (monEtudiant) {
          console.log('✅ Étudiant trouvé via méthode alternative:', monEtudiant);
          setEtudiantId(monEtudiant.id);
        } else {
          console.error('❌ Aucun étudiant trouvé avec user_id:', user.id);
          alert('Erreur: Aucun profil étudiant trouvé pour cet utilisateur');
        }
      } catch (secondError: any) {
        console.error('❌ Erreur avec la méthode alternative:', secondError);
        alert('Erreur: Impossible de récupérer les informations de l\'étudiant');
      }
    }
  };

  const loadCandidatures = async () => {
    if (!etudiantId) return;
    
    try {
      setLoading(true);
      console.log('🔄 Chargement des candidatures pour l\'étudiant:', etudiantId);
      const response = await candidatureApi.getByStudent(etudiantId);
      console.log('📥 Candidatures reçues:', response);
      
      // Adapter la réponse du nouveau contrôleur Laravel
      if (response && typeof response === 'object' && 'candidatures' in response) {
        // Nouveau format: {etudiant_id, candidatures_count, candidatures: [...]}
        setCandidatures(response.candidatures || []);
      } else if (Array.isArray(response)) {
        // Ancien format: directement un tableau
        setCandidatures(response);
      } else {
        // Fallback
        setCandidatures([]);
      }
    } catch (error: any) {
      console.error('❌ Erreur lors du chargement des candidatures:', error);
      console.error('❌ Détails de l\'erreur:', error.response?.data);
      setCandidatures([]); // Assurer qu'on a toujours un tableau
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableOptions = async () => {
    try {
      console.log('🔄 Chargement des options disponibles...');
      const options = await candidatureApi.getOptions();
      console.log('📥 Options reçues:', options);
      // Le service retourne maintenant directement les données
      setAvailableOptions((options as Option[]) || []);
    } catch (error: any) {
      console.error('❌ Erreur lors du chargement des options:', error);
      console.error('❌ Détails de l\'erreur:', error.response?.data);
    }
  };

  // Ajouter une candidature
  const handleAddCandidature = async () => {
    console.log('🔄 handleAddCandidature appelée');
    console.log('Selected option:', selectedOption);
    console.log('Etudiant ID:', etudiantId);
    
    if (!selectedOption || !etudiantId) {
      console.log('❌ Conditions non remplies - selectedOption ou etudiantId manquant');
      return;
    }

    try {
      const newOrder = candidatures.length + 1;
      const candidatureData = {
        etudiant_id: etudiantId,
        option_id: parseInt(selectedOption),
        date_c: new Date().toISOString().split('T')[0],
        ordre_c: newOrder,
        status: 'En attente' as const
      };

      console.log('📤 Envoi des données:', candidatureData);
      const result = await candidatureApi.create(candidatureData);
      console.log('✅ Candidature créée:', result);
      
      setSelectedOption('');
      setShowAddForm(false);
      loadCandidatures();
    } catch (error: any) {
      console.error('❌ Erreur complète:', error);
      console.error('❌ Réponse du serveur:', error.response);
      console.error('❌ Statut:', error.response?.status);
      console.error('❌ Données d\'erreur:', error.response?.data);
      console.error('❌ Message d\'erreur:', error.message);
      
      // Afficher le message d'erreur du backend (ex: doublon)
      if (error.response?.status === 422 && error.response?.data?.error) {
        alert(`Erreur de validation: ${error.response.data.error}`);
      } else if (error.response?.status === 401) {
        alert('Erreur d\'authentification. Veuillez vous reconnecter.');
      } else if (error.response?.status === 404) {
        alert('Endpoint non trouvé. Vérifiez la configuration des routes.');
      } else if (error.response?.status === 500) {
        alert('Erreur serveur. Vérifiez les logs du backend.');
      } else if (error.response?.data?.message) {
        alert(`Erreur: ${error.response.data.message}`);
      } else {
        alert(`Erreur lors de l'ajout de la candidature: ${error.message || 'Erreur inconnue'}`);
      }
    }
  };

  // Supprimer une candidature
  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?')) return;

    try {
      await candidatureApi.delete(id);
      loadCandidatures();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  // Gestion du drag & drop
  const handleDragStart = (e: React.DragEvent, candidatureId: number) => {
    setDraggedItem(candidatureId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetId: number) => {
    e.preventDefault();
    
    if (!draggedItem || draggedItem === targetId) {
      setDraggedItem(null);
      return;
    }

    const draggedIndex = candidatures.findIndex(c => c.id === draggedItem);
    const targetIndex = candidatures.findIndex(c => c.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    // Réorganiser localement
    const newCandidatures = [...candidatures];
    const [draggedCandidate] = newCandidatures.splice(draggedIndex, 1);
    newCandidatures.splice(targetIndex, 0, draggedCandidate);

    // Mettre à jour les ordres
    const updatedCandidatures = newCandidatures.map((candidature, index) => ({
      ...candidature,
      ordre_c: index + 1
    }));

    setCandidatures(updatedCandidatures);

    // Sauvegarder les nouveaux ordres
    try {
      for (const candidature of updatedCandidatures) {
        await candidatureApi.update(candidature.id, { ordre_c: candidature.ordre_c });
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour des ordres:', error);
      loadCandidatures(); // Recharger en cas d'erreur
    }

    setDraggedItem(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Rejeté':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return 'bg-green-100 text-green-800';
      case 'Rejeté':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  // Filtrer les options déjà sélectionnées
  const filteredOptions = availableOptions.filter(option => {
    // S'assurer que candidatures est un tableau avant d'utiliser .some()
    if (!Array.isArray(candidatures)) {
      return true; // Si pas encore chargé, montrer toutes les options
    }
    return !candidatures.some(candidature => candidature.option_id === option.id);
  });

  // Debug logs
  console.log('🔍 Debug info:');
  console.log('- User complet:', user);
  console.log('- User ID (de la table users):', user?.id);
  console.log('- Etudiant ID (de la table etudiants):', etudiantId);
  console.log('- Type de User ID:', typeof user?.id);
  console.log('- Type de Etudiant ID:', typeof etudiantId);
  console.log('- availableOptions:', availableOptions.length);
  console.log('- candidatures:', candidatures.length);
  console.log('- filteredOptions:', filteredOptions.length);
  console.log('- showAddForm:', showAddForm);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Veuillez vous connecter pour voir vos candidatures.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes Candidatures</h1>
          <p className="text-gray-600 mt-1">
            Gérez vos choix d'orientation par ordre de préférence
          </p>
        </div>
        
        <Button
          onClick={() => {
            console.log('🔄 Bouton "Ajouter une candidature" cliqué');
            console.log('Options filtrées disponibles:', filteredOptions.length);
            setShowAddForm(true);
          }}
          className="bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2"
          disabled={filteredOptions.length === 0}
        >
          <Plus className="h-4 w-4" />
          Ajouter une candidature
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-bold text-gray-900">{candidatures.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">En attente</p>
              <p className="text-xl font-bold text-gray-900">
                {candidatures.filter(c => c.status === 'En attente').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Approuvées</p>
              <p className="text-xl font-bold text-gray-900">
                {candidatures.filter(c => c.status === 'Approuvé').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rejetées</p>
              <p className="text-xl font-bold text-gray-900">
                {candidatures.filter(c => c.status === 'Rejeté').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire d'ajout */}
      {showAddForm && (
        <div className="bg-white rounded-lg border p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Ajouter une nouvelle candidature
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choisir une option
              </label>
              <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="">Sélectionner une option...</option>
                {filteredOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.branche.nom_fr} - {option.universite.nom_fr} ({option.ville.nom_fr})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddCandidature}
                disabled={!selectedOption}
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                Ajouter
              </Button>
              <Button
                onClick={() => {
                  setShowAddForm(false);
                  setSelectedOption('');
                }}
                variant="outline"
              >
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Liste des candidatures */}
      <div className="bg-white rounded-lg border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Mes candidatures par ordre de préférence
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Glissez-déposez pour réorganiser l'ordre de vos préférences
          </p>
        </div>

        {candidatures.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune candidature
            </h3>
            <p className="text-gray-600 mb-4">
              Vous n'avez pas encore ajouté de candidature.
            </p>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white"
              disabled={filteredOptions.length === 0}
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter ma première candidature
            </Button>
          </div>
        ) : (
          <div className="divide-y">
            {candidatures
              .sort((a, b) => a.ordre_c - b.ordre_c)
              .map((candidature) => (
                <div
                  key={candidature.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, candidature.id)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, candidature.id)}
                  className={`p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-move ${
                    draggedItem === candidature.id ? 'opacity-50' : ''
                  }`}
                >
                  {/* Handle de drag */}
                  <div className="flex items-center gap-3">
                    <GripVertical className="h-5 w-5 text-gray-400" />
                    <div className="flex items-center justify-center w-8 h-8 bg-orange-100 text-orange-600 rounded-full text-sm font-bold">
                      {candidature.ordre_c}
                    </div>
                  </div>

                  {/* Informations de la candidature */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.option.branche.nom_fr}
                        </p>
                        <p className="text-sm text-gray-600">Filière</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.option.universite.nom_fr}
                        </p>
                        <p className="text-sm text-gray-600">Université</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.option.ville.nom_fr}
                        </p>
                        <p className="text-sm text-gray-600">Ville</p>
                      </div>
                    </div>
                  </div>

                  {/* Statut */}
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(candidature.status)}`}>
                      {getStatusIcon(candidature.status)}
                      {candidature.status}
                    </span>

                    <button
                      onClick={() => handleDelete(candidature.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Message informatif */}
      {candidatures.length > 0 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-blue-900">
                Information importante
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                L'ordre de vos candidatures est très important. Votre première candidature 
                (ordre 1) sera traitée en priorité. Vous pouvez réorganiser l'ordre en 
                glissant-déposant les éléments.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MesCandidatures;