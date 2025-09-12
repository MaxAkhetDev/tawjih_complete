import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Filter, Download, RefreshCw, User,
  Eye, Edit, Calendar, Mail, Phone,
  CheckCircle, AlertCircle, BarChart3,
  FileSpreadsheet, FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/input';
import { NotificationToast } from '../../../components/ui/NotificationToast';
import adminEtudiantCrudApi, { SearchOptions, InscriptionStats } from '../../../services/adminEtudiantCrudApi';
import { EtudiantWithRelations } from '../../../services/adminEtudiantApi';
import { etudiantApi, ProfileCompletionData } from '../../../services/etudiantApi';

// Interface pour l'état des filtres
interface FilterState extends SearchOptions {
  showFilters: boolean;
}

const EtudiantsList: React.FC = () => {
  const navigate = useNavigate();
  
  // État principal
  const [etudiants, setEtudiants] = useState<EtudiantWithRelations[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [stats, setStats] = useState<InscriptionStats | null>(null);
  
  // Cache pour les données de completion de l'API
  const [completionData, setCompletionData] = useState<{ [etudiantId: string]: ProfileCompletionData }>({});
  
  // Sélection multiple
  const [selectedEtudiants, setSelectedEtudiants] = useState<string[]>([]);
  
  // Filtres et recherche
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    genre: undefined,
    ville: '',
    hasConseiller: undefined,
    hasHandicap: undefined,
    inscriptionComplete: undefined,
    sortBy: 'nom',
    sortOrder: 'asc',
    limit: 50,
    offset: 0,
    showFilters: false
  });
  
  // Pagination
  const [pagination, setPagination] = useState({
    total: 0,
    hasMore: false
  });

  // Charger les données au montage
  useEffect(() => {
    loadEtudiants();
    loadStats();
  }, []);

  // Recharger quand les filtres changent
  useEffect(() => {
    loadEtudiants();
  }, [filters.searchTerm, filters.genre, filters.ville, filters.hasConseiller, filters.hasHandicap, filters.inscriptionComplete, filters.sortBy, filters.sortOrder]);

  // Charger les données de completion quand les étudiants changent
  useEffect(() => {
    if (etudiants.length > 0) {
      loadCompletionData();
    }
  }, [etudiants]);

  const loadEtudiants = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await adminEtudiantCrudApi.searchAdvanced({
        searchTerm: filters.searchTerm || undefined,
        genre: filters.genre,
        ville: filters.ville || undefined,
        hasConseiller: filters.hasConseiller,
        hasHandicap: filters.hasHandicap,
        inscriptionComplete: filters.inscriptionComplete,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        limit: filters.limit,
        offset: filters.offset
      });
      
      setEtudiants(result.etudiants);
      setPagination({
        total: result.pagination.total,
        hasMore: result.pagination.hasMore
      });
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des étudiants');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await adminEtudiantCrudApi.getInscriptionStats();
      setStats(statsData);
    } catch (err) {
      console.warn('Impossible de charger les statistiques:', err);
    }
  };

  // Charger les données de completion depuis l'API
  const loadCompletionData = async () => {
    if (etudiants.length === 0) return;
    
    const cache: { [etudiantId: string]: ProfileCompletionData } = {};
    
    try {
      await Promise.all(
        etudiants.map(async (etudiant) => {
          if (etudiant.id) {
            try {
              const response = await etudiantApi.getProfileCompletion(etudiant.id.toString());
              if (response.status) {
                cache[etudiant.id] = response.data;
              }
            } catch (error) {
              console.warn(`Erreur completion pour étudiant ${etudiant.id}:`, error);
            }
          }
        })
      );
      
      setCompletionData(cache);
    } catch (error) {
      console.error('Erreur lors du chargement des données de completion:', error);
    }
  };

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      offset: 0 // Reset pagination
    }));
  };

  const handleSelectEtudiant = (id: number | string, selected: boolean) => {
    if (selected) {
      setSelectedEtudiants(prev => [...prev, id.toString()]);
    } else {
      setSelectedEtudiants(prev => prev.filter(etudiantId => etudiantId !== id.toString()));
    }
  };

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedEtudiants(etudiants.map(e => e.id.toString()));
    } else {
      setSelectedEtudiants([]);
    }
  };

  const handleExport = (format: 'excel' | 'pdf') => {
    const idsToExport = selectedEtudiants.length > 0 ? selectedEtudiants : etudiants.map(e => e.id.toString());
    
    // TODO: Implémenter l'export selon le format
    setNotification({
      type: 'success',
      message: `Export ${format.toUpperCase()} de ${idsToExport.length} étudiant(s) en cours...`
    });
  };

  const getCompletionStatus = (etudiant: EtudiantWithRelations) => {
    // Essayer d'utiliser les données de l'API d'abord
    const apiData = completionData[etudiant.id.toString()];
    if (apiData) {
      return {
        percentage: apiData.completion_percentage,
        completed: apiData.completed_sections,
        total: apiData.total_sections
      };
    }
    
    // Fallback vers le calcul local avec 4 sections (comme l'API)
    const hasPersonal = Boolean(etudiant.nom && etudiant.prenom && etudiant.cin && etudiant.email);
    const hasParents = Boolean(etudiant.parentmps && etudiant.parentmps.length > 0);
    const hasTuteur = Boolean(etudiant.tuteur);
    const hasBaccalaureat = Boolean(etudiant.baccalaureats && etudiant.baccalaureats.length > 0);
    
    const completed = [hasPersonal, hasParents, hasTuteur, hasBaccalaureat].filter(Boolean).length;
    const total = 4;
    const percentage = Math.round((completed / total) * 100);
    
    return { percentage, completed, total };
  };

  const getStatusColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* En-tête */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Étudiants</h1>
              <p className="text-gray-600 mt-2">
                Interface de consultation et gestion des étudiants inscrits
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              {selectedEtudiants.length > 0 && (
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleExport('excel')}
                    className="flex items-center gap-2"
                  >
                    <FileSpreadsheet size={18} />
                    Excel ({selectedEtudiants.length})
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleExport('pdf')}
                    className="flex items-center gap-2"
                  >
                    <FileText size={18} />
                    PDF ({selectedEtudiants.length})
                  </Button>
                </div>
              )}
              
              <Button 
                variant="outline" 
                onClick={() => handleExport('excel')}
                className="flex items-center gap-2"
              >
                <Download size={18} />
                Exporter tout
              </Button>
              
              <Button 
                variant="outline" 
                onClick={loadEtudiants}
                disabled={loading}
                className="flex items-center gap-2"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                Actualiser
              </Button>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-blue-700">{stats.total}</div>
                    <p className="text-sm text-blue-600 font-medium">Total étudiants</p>
                  </div>
                  <User className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-green-700">{stats.withParents}</div>
                    <p className="text-sm text-green-600 font-medium">Avec parents</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-orange-700">{stats.completed}</div>
                    <p className="text-sm text-orange-600 font-medium">Inscriptions complètes</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-purple-700">{stats.withBaccalaureat}</div>
                    <p className="text-sm text-purple-600 font-medium">Avec baccalauréat</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recherche et filtres */}
        <Card className="mb-8">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <CardTitle className="text-xl text-gray-900">
                Liste des Étudiants ({pagination.total})
              </CardTitle>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFilters(prev => ({ ...prev, showFilters: !prev.showFilters }))}
                  className="flex items-center gap-2"
                >
                  <Filter size={16} />
                  {filters.showFilters ? 'Masquer filtres' : 'Afficher filtres'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadEtudiants}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                  Actualiser
                </Button>
              </div>
            </div>
            
            {/* Barre de recherche principale */}
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Rechercher par nom, prénom, email, CIN, CNE ou téléphone..."
                className="pl-10 w-full"
                value={filters.searchTerm || ''}
                onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
              />
            </div>

            {/* Filtres avancés */}
            {filters.showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg mt-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Genre</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.genre || ''}
                    onChange={(e) => handleFilterChange('genre', e.target.value || undefined)}
                  >
                    <option value="">Tous</option>
                    <option value="masculin">Masculin</option>
                    <option value="feminin">Féminin</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Ville</label>
                  <Input
                    type="text"
                    placeholder="Nom de ville..."
                    value={filters.ville || ''}
                    onChange={(e) => handleFilterChange('ville', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Conseiller</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.hasConseiller?.toString() || ''}
                    onChange={(e) => handleFilterChange('hasConseiller', e.target.value ? e.target.value === 'true' : undefined)}
                  >
                    <option value="">Tous</option>
                    <option value="true">Avec conseiller</option>
                    <option value="false">Sans conseiller</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Inscription</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.inscriptionComplete?.toString() || ''}
                    onChange={(e) => handleFilterChange('inscriptionComplete', e.target.value ? e.target.value === 'true' : undefined)}
                  >
                    <option value="">Toutes</option>
                    <option value="true">Complètes</option>
                    <option value="false">Incomplètes</option>
                  </select>
                </div>
                
                <div className="md:col-span-4 flex justify-between items-center">
                  <div className="flex gap-2">
                    <select
                      className="p-2 border rounded-md"
                      value={filters.sortBy || 'nom'}
                      onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    >
                      <option value="nom">Nom</option>
                      <option value="prenom">Prénom</option>
                      <option value="email">Email</option>
                      <option value="created_at">Date création</option>
                    </select>
                    <select
                      className="p-2 border rounded-md"
                      value={filters.sortOrder || 'asc'}
                      onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
                    >
                      <option value="asc">Croissant</option>
                      <option value="desc">Décroissant</option>
                    </select>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFilters({
                      searchTerm: '',
                      genre: undefined,
                      ville: '',
                      hasConseiller: undefined,
                      hasHandicap: undefined,
                      inscriptionComplete: undefined,
                      sortBy: 'nom',
                      sortOrder: 'asc',
                      limit: 50,
                      offset: 0,
                      showFilters: false
                    })}
                  >
                    Réinitialiser
                  </Button>
                </div>
              </div>
            )}
          </CardHeader>
          
          <CardContent>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            {loading && etudiants.length === 0 ? (
              <div className="text-center py-8">
                <RefreshCw className="animate-spin mx-auto mb-4" size={32} />
                <p>Chargement des étudiants...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* En-tête avec sélection */}
                {etudiants.length > 0 && (
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={selectedEtudiants.length === etudiants.length}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-600">
                        {selectedEtudiants.length > 0 
                          ? `${selectedEtudiants.length} étudiant(s) sélectionné(s)`
                          : `Sélectionner tout (${etudiants.length})`
                        }
                      </span>
                    </div>
                    {selectedEtudiants.length > 0 && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedEtudiants([])}
                      >
                        Désélectionner tout
                      </Button>
                    )}
                  </div>
                )}

                {/* Liste des étudiants */}
                {etudiants.map((etudiant) => {
                  const completion = getCompletionStatus(etudiant);
                  const isSelected = selectedEtudiants.includes(etudiant.id.toString());
                  
                  return (
                    <div
                      key={etudiant.id}
                      className={`border rounded-lg p-4 transition-all hover:shadow-md ${
                        isSelected ? 'border-blue-300 bg-blue-50' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => handleSelectEtudiant(etudiant.id, e.target.checked)}
                            className="rounded border-gray-300"
                          />
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {etudiant.prenom} {etudiant.nom}
                              </h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(completion.percentage)}`}>
                                {completion.percentage}% complet
                              </span>
                              {etudiant.conseiller_id && (
                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                  Conseiller assigné
                                </span>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                {etudiant.email}
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                {etudiant.tel || 'Non renseigné'}
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                CIN: {etudiant.cin}
                              </div>
                            </div>
                            
                            <div className="mt-2">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    completion.percentage >= 80 ? 'bg-green-500' :
                                    completion.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${completion.percentage}%` }}
                                />
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {completion.completed}/{completion.total} sections complétées
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => navigate(`/employee/etudiants/view/${etudiant.id}`)}
                            className="flex items-center gap-2"
                          >
                            <Eye size={16} />
                            Voir
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => navigate(`/employee/etudiants/edit/${etudiant.id}`)}
                            className="flex items-center gap-2"
                          >
                            <Edit size={16} />
                            Modifier
                          </Button>
                          {/* Note: Pas de bouton "Conseiller" pour l'employé */}
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* Pagination */}
                {pagination.hasMore && (
                  <div className="text-center pt-6">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFilters(prev => ({
                          ...prev,
                          offset: (prev.offset || 0) + (prev.limit || 50)
                        }));
                      }}
                      disabled={loading}
                    >
                      Charger plus d'étudiants
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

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

export default EtudiantsList;