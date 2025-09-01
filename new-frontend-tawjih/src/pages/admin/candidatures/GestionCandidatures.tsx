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
                  <div className="divide-y">
                    {filteredCandidatures
                      .sort((a, b) => (a.ordre_c || 0) - (b.ordre_c || 0))
                      .map((candidature) => (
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
                                  {candidature.date_c 
                                    ? new Date(candidature.date_c).toLocaleDateString('fr-FR')
                                    : 'Date non spécifiée'
                                  }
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
                                  className="bg-green-600 hover:bg-green-700 text-white p-2"
                                  size="sm"
                                >
                                  <Check className="h-4 w-4" />
                                </Button>

                                <Button
                                  onClick={() => updateCandidatureStatus(candidature.id, 'Rejeté')}
                                  disabled={updating === candidature.id}
                                  className="bg-red-600 hover:bg-red-700 text-white p-2"
                                  size="sm"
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
    </div>
  );
};

export default GestionCandidatures;
