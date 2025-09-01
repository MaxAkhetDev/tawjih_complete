import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Check, 
  X, 
  Search, 
  Download,
  RefreshCw,
  Calendar,
  GraduationCap,
  Building2,
  Users
} from 'lucide-react';
import { candidatureApi, type CandidaturesByStudent, type Candidature } from '../../../services/candidatureApi';
import { Button } from '../../../components/ui/Button';

const GestionCandidatures: React.FC = () => {
  const [candidaturesByStudent, setCandidaturesByStudent] = useState<CandidaturesByStudent[]>([]);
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
      console.log('🔄 Chargement des candidatures groupées par étudiant...');
      const response = await candidatureApi.getAllByStudents();
      console.log('📥 Candidatures reçues:', response);
      
      setCandidaturesByStudent(response.data || []);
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
      
      // Mettre à jour localement dans la structure groupée
      setCandidaturesByStudent(prev => 
        prev.map(studentGroup => ({
          ...studentGroup,
          candidatures: studentGroup.candidatures.map(candidature => 
            candidature.id === candidatureId 
              ? { ...candidature, status: newStatus }
              : candidature
          )
        }))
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

  // Helper function pour extraire le texte recherchable
  const getSearchableText = (value: any): string => {
    if (!value) return '';
    return value.nom_fr || '';
  };

  // Filtrage des candidatures groupées par étudiant
  const filteredCandidaturesByStudent = candidaturesByStudent.map(studentGroup => {
    // Filtrer les candidatures de cet étudiant
    const filteredCandidatures = studentGroup.candidatures.filter(candidature => {
      const matchesSearch = !searchTerm || 
        studentGroup.etudiant.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        studentGroup.etudiant.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        studentGroup.etudiant.cne?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getSearchableText(candidature.option?.branche).toLowerCase().includes(searchTerm.toLowerCase()) ||
        getSearchableText(candidature.option?.universite).toLowerCase().includes(searchTerm.toLowerCase()) ||
        getSearchableText(candidature.option?.ville).toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesStatus = statusFilter === 'all' || candidature.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    return {
      ...studentGroup,
      candidatures: filteredCandidatures
    };
  }).filter(studentGroup => studentGroup.candidatures.length > 0); // Ne garder que les étudiants avec des candidatures qui correspondent

  // Calculer les statistiques à partir des candidatures filtrées
  const allFilteredCandidatures = filteredCandidaturesByStudent.flatMap(group => group.candidatures);
  const currentStats = {
    total: allFilteredCandidatures.length,
    enAttente: allFilteredCandidatures.filter(c => c.status === 'En attente').length,
    approuvees: allFilteredCandidatures.filter(c => c.status === 'Approuvé').length,
    rejetees: allFilteredCandidatures.filter(c => c.status === 'Rejeté').length,
    totalStudents: filteredCandidaturesByStudent.length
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
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Étudiants</p>
              <p className="text-xl font-bold text-gray-900">{currentStats.totalStudents}</p>
            </div>
          </div>
        </div>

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

      {/* Filtres */}
      <div className="bg-white rounded-lg border p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rechercher
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Nom, prénom, CNE, filière, université..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>
          
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="Approuvé">Approuvé</option>
              <option value="Rejeté">Rejeté</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des candidatures groupées par étudiant */}
      <div className="space-y-6">
        {filteredCandidaturesByStudent.length === 0 ? (
          <div className="bg-white rounded-lg border p-12 text-center">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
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
          filteredCandidaturesByStudent.map((studentGroup) => (
            <div key={studentGroup.etudiant.id} className="bg-white rounded-lg border">
              {/* En-tête étudiant */}
              <div className="p-4 bg-gray-50 border-b rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-full font-bold">
                      {studentGroup.etudiant.nom?.[0]}{studentGroup.etudiant.prenom?.[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {studentGroup.etudiant.prenom} {studentGroup.etudiant.nom}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        {studentGroup.etudiant.cne && (
                          <span>CNE: {studentGroup.etudiant.cne}</span>
                        )}
                        {studentGroup.etudiant.email && (
                          <span>Email: {studentGroup.etudiant.email}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Candidatures</p>
                    <p className="text-lg font-bold text-gray-900">{studentGroup.candidatures.length}</p>
                  </div>
                </div>
              </div>

              {/* Liste des candidatures de cet étudiant */}
              <div className="divide-y">
                {studentGroup.candidatures.map((candidature) => (
                  <div key={candidature.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Ordre */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-10 h-10 bg-orange-100 text-orange-600 rounded-full font-bold">
                            {candidature.ordre_c}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Choix #{candidature.ordre_c}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(candidature.date_c).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </div>

                        {/* Filière/Branche */}
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {candidature.option?.branche?.nom_fr || 'Branche non spécifiée'}
                            </p>
                            <p className="text-sm text-gray-600">Filière</p>
                          </div>
                        </div>

                        {/* Université */}
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {candidature.option?.universite?.nom_fr || 'Université non spécifiée'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {candidature.option?.ville?.nom_fr || 'Ville non spécifiée'}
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
                          onClick={() => setViewingCandidature(candidature)}
                          variant="outline"
                          size="sm"
                          className="p-2"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        {candidature.status === 'En attente' && (
                          <>
                            <Button
                              onClick={() => updateCandidatureStatus(candidature.id, 'Approuvé')}
                              disabled={updating === candidature.id}
                              size="sm"
                              className="bg-green-500 hover:bg-green-600 text-white p-2"
                            >
                              {updating === candidature.id ? (
                                <RefreshCw className="h-4 w-4 animate-spin" />
                              ) : (
                                <Check className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              onClick={() => updateCandidatureStatus(candidature.id, 'Rejeté')}
                              disabled={updating === candidature.id}
                              size="sm"
                              className="bg-red-500 hover:bg-red-600 text-white p-2"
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
            </div>
          ))
        )}
      </div>

      {/* Modal de détails */}
      {viewingCandidature && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Détails de la candidature
              </h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">Ordre de préférence</label>
                  <p className="font-medium">#{viewingCandidature.ordre_c}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Statut</label>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(viewingCandidature.status)}`}>
                    {getStatusIcon(viewingCandidature.status)}
                    {viewingCandidature.status}
                  </span>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Filière</label>
                  <p className="font-medium">{viewingCandidature.option?.branche?.nom_fr || 'Non spécifiée'}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Université</label>
                  <p className="font-medium">{viewingCandidature.option?.universite?.nom_fr || 'Non spécifiée'}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Ville</label>
                  <p className="font-medium">{viewingCandidature.option?.ville?.nom_fr || 'Ville non spécifiée'}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Date de candidature</label>
                  <p className="font-medium">{new Date(viewingCandidature.date_c).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <Button
                onClick={() => setViewingCandidature(null)}
                variant="outline"
              >
                Fermer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionCandidatures;
