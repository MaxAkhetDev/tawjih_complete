import { useEffect, useState } from 'react';
import { candidatureApi, type Candidature, type CandidaturesByStudent, type CandidaturesStats } from '../../../services/candidatureApi';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import { Users, FileText, CheckCircle, Clock, TrendingUp, Search, Filter, Download } from 'lucide-react';

const GestionCandidatures = () => {
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [candidaturesByStudent, setCandidaturesByStudent] = useState<CandidaturesByStudent[]>([]);
  const [stats, setStats] = useState<CandidaturesStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'flat' | 'grouped'>('grouped');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Candidature | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Charger les statistiques
      const statsData = await candidatureApi.getStats();
      setStats(statsData);

      if (view === 'grouped') {
        // Charger les candidatures groupées par étudiant
        const groupedData = await candidatureApi.getAllByStudents();
        setCandidaturesByStudent(groupedData.data || []);
      } else {
        // Charger toutes les candidatures (liste plate)
        const groupedData = await candidatureApi.getAllByStudents();
        // Aplatir les candidatures pour la vue liste
        const flatCandidatures = groupedData.data?.reduce((acc: Candidature[], studentData) => {
          return acc.concat(studentData.candidatures || []);
        }, []) || [];
        setCandidatures(flatCandidatures);
      }
    } catch (error) {
      setError('Erreur lors du chargement des candidatures');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Changement de vue
  useEffect(() => {
    if (!loading) {
      fetchData();
    }
  }, [view]);

  const handleStatusUpdate = async (candidatureId: number, newStatus: string) => {
    try {
      await candidatureApi.update(candidatureId, { status: newStatus as any });
      fetchData(); // Recharger les données
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
    }
  };

  const handleView = (candidature: Candidature) => {
    setViewingItem(candidature);
  };

  // Export CSV
  const exportToCSV = () => {
    const headers = ['Étudiant', 'CNE', 'Université', 'Branche', 'Ville', 'Ordre', 'Statut', 'Date'];
    const csvData = candidatures.map(item => [
      `${item.etudiant?.prenom} ${item.etudiant?.nom}`,
      item.etudiant?.cne || '',
      item.option?.universite?.nom_fr || '',
      item.option?.branche?.nom_fr || '',
      item.option?.ville?.nom_fr || '',
      item.ordre_c.toString(),
      item.status,
      new Date(item.date_c).toLocaleDateString('fr-FR')
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `candidatures_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // Colonnes pour la vue plate
  const flatColumns: DataTableColumn<Candidature>[] = [
    { 
      key: 'etudiant_id', 
      label: 'Étudiant', 
      render: (_, item) => `${item.etudiant?.prenom || ''} ${item.etudiant?.nom || ''}` 
    },
    { 
      key: 'option_id', 
      label: 'Université', 
      render: (_, item) => item.option?.universite?.nom_fr || 'Non spécifiée' 
    },
    { 
      key: 'option_id', 
      label: 'Branche', 
      render: (_, item) => item.option?.branche?.nom_fr || 'Non spécifiée' 
    },
    { 
      key: 'option_id', 
      label: 'Ville', 
      render: (_, item) => item.option?.ville?.nom_fr || 'Non spécifiée' 
    },
    { key: 'ordre_c', label: 'Ordre', sortable: true },
    { 
      key: 'status', 
      label: 'Statut', 
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Approuvé' ? 'bg-green-100 text-green-800' :
          value === 'Rejeté' ? 'bg-red-100 text-red-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {String(value)}
        </span>
      )
    }
  ];

  // Statistiques cards
  const statsCards = stats ? [
    {
      label: 'Total Candidatures',
      count: stats.total_candidatures,
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: FileText
    },
    {
      label: 'Étudiants Candidats',
      count: stats.students_with_candidatures,
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: Users
    },
    {
      label: 'En Attente',
      count: stats.by_status['En attente'] || 0,
      color: 'text-yellow-600',
      bgColor: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
      icon: Clock
    },
    {
      label: 'Moyenne par Étudiant',
      count: stats.average_candidatures_per_student,
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: TrendingUp
    }
  ] : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Gestion des Candidatures</h1>
            <p className="text-orange-100 mt-2">Administration des candidatures étudiantes</p>
          </div>
          <FileText className="h-12 w-12 text-orange-200" />
        </div>
      </div>

      {/* Statistiques */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color} mt-1`}>
                      {typeof stat.count === 'number' && stat.count % 1 !== 0 
                        ? stat.count.toFixed(1) 
                        : stat.count
                      }
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Contrôles */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Bascule de vue */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('grouped')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  view === 'grouped'
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Par Étudiant
              </button>
              <button
                onClick={() => setView('flat')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  view === 'flat'
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Liste Complete
              </button>
            </div>

            {/* Recherche */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher par nom, CNE..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
              />
            </div>

            {/* Filtre statut */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white min-w-[140px]"
              >
                <option value="all">Tous les statuts</option>
                <option value="En attente">En attente</option>
                <option value="Approuvé">Approuvé</option>
                <option value="Rejeté">Rejeté</option>
              </select>
            </div>
          </div>

          {/* Export */}
          <button
            onClick={exportToCSV}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium flex items-center space-x-2"
          >
            <Download className="h-5 w-5" />
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      {/* Affichage des erreurs */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-600 font-medium">{error}</div>
        </div>
      )}

      {/* Contenu principal */}
      {view === 'grouped' ? (
        // Vue groupée par étudiant
        <div className="space-y-4">
          {candidaturesByStudent.map((studentData) => (
            <div key={studentData.etudiant.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {studentData.etudiant.prenom} {studentData.etudiant.nom}
                    </h3>
                    <p className="text-gray-600">CNE: {studentData.etudiant.cne} • Email: {studentData.etudiant.email}</p>
                  </div>
                  <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {studentData.candidatures_count} candidature{studentData.candidatures_count > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <DataTable
                  data={studentData.candidatures}
                  columns={flatColumns}
                  onView={handleView}
                  searchable={false}
                  filterable={false}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Vue liste plate
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <DataTable
            data={candidatures}
            columns={flatColumns}
            onView={handleView}
            searchable={false}
            filterable={false}
          />
        </div>
      )}

      {/* Modal de visualisation */}
      {viewingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-2xl">
              <h2 className="text-2xl font-bold">Détails de la Candidature</h2>
              <p className="text-orange-100 mt-1">Informations complètes de la candidature</p>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Informations étudiant */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-100">
                  <h3 className="font-semibold text-lg text-blue-800 mb-4 flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Informations Étudiant
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Nom complet:</span>
                      <span className="font-medium text-gray-900">
                        {viewingItem.etudiant?.prenom} {viewingItem.etudiant?.nom}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">CNE:</span>
                      <span className="font-medium text-gray-900">{viewingItem.etudiant?.cne}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-900">{viewingItem.etudiant?.email}</span>
                    </div>
                  </div>
                </div>

                {/* Informations candidature */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-5 border border-orange-100">
                  <h3 className="font-semibold text-lg text-orange-800 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Détails Candidature
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Ordre de préférence:</span>
                      <span className="font-medium text-gray-900">{viewingItem.ordre_c}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Date de candidature:</span>
                      <span className="font-medium text-gray-900">
                        {new Date(viewingItem.date_c).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Statut:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        viewingItem.status === 'Approuvé' ? 'bg-green-100 text-green-800' :
                        viewingItem.status === 'Rejeté' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {viewingItem.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Informations option */}
                {viewingItem.option && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100 lg:col-span-2">
                    <h3 className="font-semibold text-lg text-green-800 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Option Choisie
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <span className="text-sm text-gray-600">Université:</span>
                        <p className="font-medium text-gray-900">{viewingItem.option.universite?.nom_fr}</p>
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm text-gray-600">Branche:</span>
                        <p className="font-medium text-gray-900">{viewingItem.option.branche?.nom_fr}</p>
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm text-gray-600">Ville:</span>
                        <p className="font-medium text-gray-900">{viewingItem.option.ville?.nom_fr}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <select
                  value={viewingItem.status}
                  onChange={(e) => handleStatusUpdate(viewingItem.id, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="En attente">En attente</option>
                  <option value="Approuvé">Approuvé</option>
                  <option value="Rejeté">Rejeté</option>
                </select>
                <button
                  onClick={() => setViewingItem(null)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionCandidatures;
