import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Check, 
  X, 
  Search, 
  Filter,
  Download,
  RefreshCw,
  Calendar,
  GraduationCap,
  Building2
} from 'lucide-react';
import { candidatureApi } from '../../../services/candidatureApi';
import { Button } from '../../../components/ui/Button';

interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  cne?: string;
  email?: string;
}

interface Option {
  id: number;
  ville?: string;
  universite?: string;
  branche?: string;
}

interface Candidature {
  id: number;
  etudiant_id: number;
  option_id: number;
  date_c: string;
  ordre_c: number;
  status: 'En attente' | 'Approuvé' | 'Rejeté';
  option: Option;
  etudiant?: Etudiant;
}

interface ApiResponse {
  total: number;
  candidatures: Candidature[];
}

const GestionCandidatures: React.FC = () => {
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewingCandidature, setViewingCandidature] = useState<Candidature | null>(null);
  const [updating, setUpdating] = useState<number | null>(null);

  useEffect(() => {
    loadCandidatures();
  }, []);

  const loadCandidatures = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement de toutes les candidatures...');
      const response = await candidatureApi.fetchAll() as ApiResponse;
      console.log('📥 Candidatures reçues:', response);
      
      // La nouvelle API retourne déjà les candidatures avec les informations des étudiants
      setCandidatures(response.candidatures || []);
    } catch (error: any) {
      console.error('❌ Erreur lors du chargement des candidatures:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCandidatureStatus = async (candidatureId: number, newStatus: 'Approuvé' | 'Rejeté') => {
    if (!confirm(`Êtes-vous sûr de vouloir ${newStatus.toLowerCase()} cette candidature ?`)) {
      return;
    }

    try {
      setUpdating(candidatureId);
      console.log(`🔄 Mise à jour du statut vers "${newStatus}" pour la candidature ${candidatureId}`);
      
      await candidatureApi.update(candidatureId, { status: newStatus });
      
      // Mettre à jour localement
      setCandidatures(prev => 
        prev.map(candidature => 
          candidature.id === candidatureId 
            ? { ...candidature, status: newStatus }
            : candidature
        )
      );
      
      console.log(`✅ Statut mis à jour avec succès`);
      alert(`Candidature ${newStatus.toLowerCase()}e avec succès !`);
      
    } catch (error: any) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      alert(`Erreur lors de la mise à jour: ${error.response?.data?.message || error.message}`);
    } finally {
      setUpdating(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejeté':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return <Check className="h-4 w-4" />;
      case 'Rejeté':
        return <X className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  // Filtrage des candidatures
  const filteredCandidatures = candidatures.filter(candidature => {
    const matchesSearch = !searchTerm || 
      candidature.etudiant?.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidature.etudiant?.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidature.etudiant?.cne?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidature.option?.branche?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidature.option?.universite?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'all' || candidature.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculer les statistiques à partir des candidatures filtrées
  const currentStats = {
    total: candidatures.length,
    enAttente: candidatures.filter(c => c.status === 'En attente').length,
    approuvees: candidatures.filter(c => c.status === 'Approuvé').length,
    rejetees: candidatures.filter(c => c.status === 'Rejeté').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Candidatures</h1>
          <p className="text-gray-600 mt-1">
            Validez ou rejetez les candidatures des étudiants
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button
            onClick={loadCandidatures}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Actualiser
          </Button>
          
          <Button
            variant="outline"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <GraduationCap className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-bold text-gray-900">{currentStats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Calendar className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">En attente</p>
              <p className="text-xl font-bold text-gray-900">{currentStats.enAttente}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Approuvées</p>
              <p className="text-xl font-bold text-gray-900">{currentStats.approuvees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <X className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rejetées</p>
              <p className="text-xl font-bold text-gray-900">{currentStats.rejetees}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white rounded-lg border p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Rechercher par nom d'étudiant, filière, université..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="Approuvé">Approuvé</option>
              <option value="Rejeté">Rejeté</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des candidatures */}
      <div className="bg-white rounded-lg border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Candidatures ({filteredCandidatures.length})
          </h2>
        </div>

        {filteredCandidatures.length === 0 ? (
          <div className="p-12 text-center">
            <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune candidature trouvée
            </h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all' 
                ? 'Aucune candidature ne correspond aux critères de recherche.'
                : 'Aucune candidature n\'a été soumise pour le moment.'
              }
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredCandidatures.map((candidature) => (
              <div key={candidature.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Étudiant */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-full font-bold">
                        {candidature.ordre_c}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.etudiant ? 
                            `${candidature.etudiant.prenom} ${candidature.etudiant.nom}` : 
                            `Étudiant #${candidature.etudiant_id}`
                          }
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(candidature.date_c).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>

                    {/* Filière */}
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.option.branche}
                        </p>
                        <p className="text-sm text-gray-600">Filière</p>
                      </div>
                    </div>

                    {/* Université */}
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {candidature.option.universite}
                        </p>
                        <p className="text-sm text-gray-600">
                          {candidature.option.ville || 'Ville non spécifiée'}
                        </p>
                      </div>
                    </div>

                    {/* Statut */}
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(candidature.status)}`}>
                        {getStatusIcon(candidature.status)}
                        {candidature.status}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setViewingCandidature(candidature)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    {candidature.status === 'En attente' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => updateCandidatureStatus(candidature.id, 'Approuvé')}
                          disabled={updating === candidature.id}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          {updating === candidature.id ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                          ) : (
                            <Check className="h-4 w-4" />
                          )}
                        </Button>

                        <Button
                          size="sm"
                          onClick={() => updateCandidatureStatus(candidature.id, 'Rejeté')}
                          disabled={updating === candidature.id}
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          {updating === candidature.id ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de détails */}
      {viewingCandidature && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Détails de la candidature</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewingCandidature(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Informations étudiant */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Informations de l'étudiant</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Nom complet</label>
                    <p className="font-medium">
                      {viewingCandidature.etudiant ? 
                        `${viewingCandidature.etudiant.prenom} ${viewingCandidature.etudiant.nom}` : 
                        `Étudiant #${viewingCandidature.etudiant_id}`
                      }
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Ordre de préférence</label>
                    <p className="font-medium">{viewingCandidature.ordre_c}</p>
                  </div>
                </div>
              </div>

              {/* Informations candidature */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Détails de la candidature</h4>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Filière</label>
                    <p className="font-medium">{viewingCandidature.option?.branche || 'Non spécifiée'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Université</label>
                    <p className="font-medium">{viewingCandidature.option?.universite || 'Non spécifiée'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Ville</label>
                    <p className="font-medium">{viewingCandidature.option?.ville || 'Ville non spécifiée'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Date de candidature</label>
                    <p className="font-medium">{new Date(viewingCandidature.date_c).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Statut actuel</label>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(viewingCandidature.status)}`}>
                      {getStatusIcon(viewingCandidature.status)}
                      {viewingCandidature.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {viewingCandidature.status === 'En attente' && (
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    onClick={() => {
                      updateCandidatureStatus(viewingCandidature.id, 'Approuvé');
                      setViewingCandidature(null);
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white flex-1"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Approuver
                  </Button>
                  
                  <Button
                    onClick={() => {
                      updateCandidatureStatus(viewingCandidature.id, 'Rejeté');
                      setViewingCandidature(null);
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white flex-1"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Rejeter
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionCandidatures;
