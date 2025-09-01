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
      await candidatureApi.update(candidatureId, { status: newStatus });
      await loadCandidatures();
    } catch (error: any) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      alert('Erreur lors de la mise à jour du statut');
    } finally {
      setUpdating(null);
    }
  };

  const exportToCSV = () => {
    const csvData: string[][] = [];
    
    // En-têtes
    csvData.push([
      'Nom Étudiant',
      'CNE',
      'Email', 
      'Université',
      'Branche',
      'Ville',
      'Ordre',
      'Statut',
      'Date Candidature'
    ]);

    // Données
    candidaturesByStudent.forEach(studentData => {
      studentData.candidatures?.forEach(candidature => {
        csvData.push([
          `${studentData.etudiant.prenom} ${studentData.etudiant.nom}`,
          studentData.etudiant.cne || '',
          studentData.etudiant.email || '',
          candidature.option?.universite?.nom_fr || '',
          candidature.option?.branche?.nom_fr || '',
          candidature.option?.ville?.nom_fr || '',
          candidature.ordre_c?.toString() || '',
          candidature.status || '',
          candidature.date_c ? new Date(candidature.date_c).toLocaleDateString('fr-FR') : ''
        ]);
      });
    });

    const csvContent = csvData
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `candidatures_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'En attente': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'En attente' },
      'Approuvé': { bg: 'bg-green-100', text: 'text-green-800', label: 'Approuvé' },
      'Rejeté': { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejeté' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['En attente'];
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Filtrage des données
  const filteredData = candidaturesByStudent.filter(studentData => {
    const studentMatch = searchTerm === '' || 
      studentData.etudiant.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      studentData.etudiant.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      studentData.etudiant.cne?.toLowerCase().includes(searchTerm.toLowerCase());

    const hasMatchingCandidatures = statusFilter === 'all' || 
      studentData.candidatures?.some(c => c.status === statusFilter);

    return studentMatch && hasMatchingCandidatures;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          <p className="text-gray-600">Chargement des candidatures...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between text-white">
            <div>
              <h1 className="text-3xl font-bold">Gestion des Candidatures</h1>
              <p className="text-orange-100 mt-1">Administration des candidatures étudiantes</p>
            </div>
            <Users className="h-12 w-12 text-orange-200" />
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Étudiants</p>
                <p className="text-2xl font-semibold text-gray-900">{candidaturesByStudent.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <GraduationCap className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Candidatures</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {candidaturesByStudent.reduce((total, student) => total + (student.candidatures?.length || 0), 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Check className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approuvées</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {candidaturesByStudent.reduce((total, student) => 
                    total + (student.candidatures?.filter(c => c.status === 'Approuvé').length || 0), 0
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {candidaturesByStudent.reduce((total, student) => 
                    total + (student.candidatures?.filter(c => c.status === 'En attente').length || 0), 0
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'outils */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Recherche */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, prénom ou CNE..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* Filtre statut */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">Tous les statuts</option>
                <option value="En attente">En attente</option>
                <option value="Approuvé">Approuvé</option>
                <option value="Rejeté">Rejeté</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={loadCandidatures}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Actualiser</span>
              </Button>
              
              <Button
                onClick={exportToCSV}
                className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Exporter</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Liste des candidatures groupées */}
        <div className="space-y-6">
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune candidature trouvée</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Aucune candidature ne correspond à vos critères de recherche.' 
                  : 'Aucune candidature n\'a été soumise pour le moment.'
                }
              </p>
            </div>
          ) : (
            filteredData.map((studentData) => {
              const filteredCandidatures = statusFilter === 'all' 
                ? studentData.candidatures 
                : studentData.candidatures?.filter(c => c.status === statusFilter);

              if (!filteredCandidatures || filteredCandidatures.length === 0) return null;

              return (
                <div key={studentData.etudiant.id} className="bg-white rounded-lg shadow overflow-hidden">
                  {/* En-tête étudiant */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-orange-100 rounded-full p-2">
                          <Users className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {studentData.etudiant.prenom} {studentData.etudiant.nom}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>CNE: {studentData.etudiant.cne}</span>
                            <span>•</span>
                            <span>{studentData.etudiant.email}</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                        {studentData.candidatures_count} candidature{studentData.candidatures_count > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>

                  {/* Liste des candidatures */}
                  <div className="divide-y divide-gray-200">
                    {filteredCandidatures.map((candidature) => (
                      <div key={candidature.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <Building2 className="h-4 w-4 text-gray-400" />
                                <span className="text-sm font-medium text-gray-900">
                                  {candidature.option?.universite?.nom_fr || 'Non spécifiée'}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">
                                {candidature.option?.branche?.nom_fr || 'Branche non spécifiée'}
                              </p>
                            </div>

                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {candidature.option?.ville?.nom_fr || 'Ville non spécifiée'}
                              </p>
                              <p className="text-sm text-gray-600">Ordre: {candidature.ordre_c}</p>
                            </div>

                            <div>
                              {getStatusBadge(candidature.status)}
                            </div>

                            <div className="text-sm text-gray-600">
                              <div className="flex items-center space-x-1">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {candidature.date_c 
                                    ? new Date(candidature.date_c).toLocaleDateString('fr-FR')
                                    : 'Date non spécifiée'
                                  }
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center space-x-2 ml-4">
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
                                  className="bg-green-600 hover:bg-green-700 p-2"
                                  size="sm"
                                  disabled={updating === candidature.id}
                                >
                                  <Check className="h-4 w-4" />
                                </Button>

                                <Button
                                  onClick={() => updateCandidatureStatus(candidature.id, 'Rejeté')}
                                  className="bg-red-600 hover:bg-red-700 p-2"
                                  size="sm"
                                  disabled={updating === candidature.id}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal de détails */}
        {viewingCandidature && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-6 rounded-t-lg">
                <h2 className="text-xl font-bold">Détails de la Candidature</h2>
                <p className="text-orange-100 mt-1">Informations complètes</p>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Informations étudiant */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Informations Étudiant
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Nom complet:</span>
                      <p className="font-medium">
                        {viewingCandidature.etudiant?.prenom} {viewingCandidature.etudiant?.nom}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">CNE:</span>
                      <p className="font-medium">{viewingCandidature.etudiant?.cne}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600">Email:</span>
                      <p className="font-medium">{viewingCandidature.etudiant?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Informations candidature */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Détails de la Candidature
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Université:</span>
                      <p className="font-medium">{viewingCandidature.option?.universite?.nom_fr}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Branche:</span>
                      <p className="font-medium">{viewingCandidature.option?.branche?.nom_fr}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Ville:</span>
                      <p className="font-medium">{viewingCandidature.option?.ville?.nom_fr}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Ordre de préférence:</span>
                      <p className="font-medium">{viewingCandidature.ordre_c}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Date de candidature:</span>
                      <p className="font-medium">
                        {viewingCandidature.date_c 
                          ? new Date(viewingCandidature.date_c).toLocaleDateString('fr-FR')
                          : 'Non spécifiée'
                        }
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Statut:</span>
                      <div className="mt-1">
                        {getStatusBadge(viewingCandidature.status)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  {viewingCandidature.status === 'En attente' && (
                    <>
                      <Button
                        onClick={() => {
                          updateCandidatureStatus(viewingCandidature.id, 'Approuvé');
                          setViewingCandidature(null);
                        }}
                        className="bg-green-600 hover:bg-green-700"
                        disabled={updating === viewingCandidature.id}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Approuver
                      </Button>

                      <Button
                        onClick={() => {
                          updateCandidatureStatus(viewingCandidature.id, 'Rejeté');
                          setViewingCandidature(null);
                        }}
                        className="bg-red-600 hover:bg-red-700"
                        disabled={updating === viewingCandidature.id}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Rejeter
                      </Button>
                    </>
                  )}
                  
                  <Button
                    onClick={() => setViewingCandidature(null)}
                    variant="outline"
                  >
                    Fermer
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GestionCandidatures;
