import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, Download, RefreshCw, User, UserCheck, Users } from 'lucide-react';
import EtudiantDataTable from '../../../components/ui/EtudiantDataTable';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/input';
import { adminEtudiantApi, EtudiantWithRelations } from '../../../services/adminEtudiantApi';
import { NotificationToast } from '../../../components/ui/NotificationToast';

interface FilterState {
  search: string;
  genre: string;
  ville: string;
  hasConseiller: string;
  handicap: string;
  completion: string; // Nouveau filtre pour la complétude
}

const EtudiantsList: React.FC = () => {
  const navigate = useNavigate();
  
  // État local
  const [etudiants, setEtudiants] = useState<EtudiantWithRelations[]>([]);
  const [filteredEtudiants, setFilteredEtudiants] = useState<EtudiantWithRelations[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // Filtres
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    genre: '',
    ville: '',
    hasConseiller: '',
    handicap: '',
    completion: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Charger les étudiants au montage du composant
  useEffect(() => {
    fetchEtudiants();
  }, []);

  // Appliquer les filtres quand ils changent
  useEffect(() => {
    applyFilters();
  }, [filters, etudiants]);

  const fetchEtudiants = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminEtudiantApi.fetchAll();
      setEtudiants(data);
    } catch (err: any) {
      console.error('Erreur lors du chargement:', err);
      setError('Erreur lors du chargement des étudiants');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...etudiants];

    // Filtre de recherche textuelle
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(etudiant =>
        etudiant.nom.toLowerCase().includes(searchTerm) ||
        etudiant.prenom.toLowerCase().includes(searchTerm) ||
        etudiant.email.toLowerCase().includes(searchTerm) ||
        etudiant.cin.toLowerCase().includes(searchTerm) ||
        (etudiant.cne && etudiant.cne.toLowerCase().includes(searchTerm)) ||
        (etudiant.tel && etudiant.tel.toLowerCase().includes(searchTerm))
      );
    }

    // Filtre par genre
    if (filters.genre) {
      filtered = filtered.filter(etudiant => etudiant.genre === filters.genre);
    }

    // Filtre par ville
    if (filters.ville) {
      filtered = filtered.filter(etudiant => 
        etudiant.ville_fr && etudiant.ville_fr.toLowerCase().includes(filters.ville.toLowerCase())
      );
    }

    // Filtre par présence de conseiller
    if (filters.hasConseiller) {
      if (filters.hasConseiller === 'oui') {
        filtered = filtered.filter(etudiant => etudiant.conseiller_id);
      } else if (filters.hasConseiller === 'non') {
        filtered = filtered.filter(etudiant => !etudiant.conseiller_id);
      }
    }

    // Filtre par handicap
    if (filters.handicap) {
      if (filters.handicap === 'oui') {
        filtered = filtered.filter(etudiant => etudiant.handicap && etudiant.handicap !== '');
      } else if (filters.handicap === 'non') {
        filtered = filtered.filter(etudiant => !etudiant.handicap || etudiant.handicap === '');
      }
    }

    setFilteredEtudiants(filtered);
  };

  // Gestionnaires d'événements
  const handleCreateEtudiant = () => {
    navigate('/admin/etudiants/nouveau');
  };
  
  const handleEditEtudiant = (id: string) => {
    navigate(`/admin/etudiants/edit/${id}`);
  };

  const handleViewEtudiant = (id: string) => {
    navigate(`/admin/etudiants/view/${id}`);
  };

  const handleDeleteEtudiant = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ? Cette action est irréversible.')) {
      return;
    }

    try {
      await adminEtudiantApi.delete(id);
      setNotification({
        type: 'success',
        message: 'Étudiant supprimé avec succès'
      });
      fetchEtudiants(); // Recharger la liste
    } catch (err: any) {
      console.error('Erreur lors de la suppression:', err);
      setNotification({
        type: 'error',
        message: 'Erreur lors de la suppression de l\'étudiant'
      });
    }
  };

  const handleManageConseiller = (id: string) => {
    navigate(`/admin/etudiants/${id}/conseiller`);
  };

  const handleFilterChange = (field: keyof FilterState, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      genre: '',
      ville: '',
      hasConseiller: '',
      handicap: '',
      completion: ''
    });
  };

  const exportData = () => {
    // TODO: Implémenter l'export des données
    console.log('Export des données des étudiants');
    setNotification({
      type: 'success',
      message: 'Export en cours...'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion des Étudiants</h1>
              <p className="text-gray-600 mt-2">
                Gérez les comptes et informations des étudiants inscrits dans le système
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                variant="outline" 
                onClick={exportData}
                className="flex items-center gap-2 whitespace-nowrap"
                disabled={loading}
              >
                <Download size={18} />
                Exporter
              </Button>
              <Button 
                onClick={handleCreateEtudiant} 
                className="flex items-center gap-2 whitespace-nowrap bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                <Plus size={18} />
                Nouvel Étudiant
              </Button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-700">{etudiants.length}</div>
                  <p className="text-sm text-blue-600 font-medium">Total étudiants</p>
                </div>
                <User className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-700">
                    {etudiants.filter(e => e.conseiller_id).length}
                  </div>
                  <p className="text-sm text-green-600 font-medium">Avec conseiller</p>
                </div>
                <UserCheck className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-purple-700">
                    {etudiants.filter(e => e.handicap && e.handicap !== '').length}
                  </div>
                  <p className="text-sm text-purple-600 font-medium">Avec handicap</p>
                </div>
                <Users className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-700">
                    {filteredEtudiants.length}
                  </div>
                  <p className="text-sm text-orange-600 font-medium">Résultats filtrés</p>
                </div>
                <Search className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters Section */}
        <Card className="mb-8">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <CardTitle className="text-xl text-gray-900">Liste des Étudiants</CardTitle>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <Filter size={16} />
                  {showFilters ? 'Masquer filtres' : 'Afficher filtres'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchEtudiants}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                  Actualiser
                </Button>
              </div>
            </div>
            
            {/* Main Search Bar */}
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Rechercher par nom, prénom, email, CIN, CNE ou téléphone..."
                className="pl-10 w-full"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>

            {/* Filtres avancés */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg mt-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Genre</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.genre}
                    onChange={(e) => handleFilterChange('genre', e.target.value)}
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
                    value={filters.ville}
                    onChange={(e) => handleFilterChange('ville', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Conseiller</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.hasConseiller}
                    onChange={(e) => handleFilterChange('hasConseiller', e.target.value)}
                  >
                    <option value="">Tous</option>
                    <option value="oui">Avec conseiller</option>
                    <option value="non">Sans conseiller</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Handicap</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.handicap}
                    onChange={(e) => handleFilterChange('handicap', e.target.value)}
                  >
                    <option value="">Tous</option>
                    <option value="oui">Avec handicap</option>
                    <option value="non">Sans handicap</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Complétude</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={filters.completion}
                    onChange={(e) => handleFilterChange('completion', e.target.value)}
                  >
                    <option value="">Tous</option>
                    <option value="complete">Complète (≥80%)</option>
                    <option value="partial">Partielle (50-79%)</option>
                    <option value="incomplete">Incomplète (&lt;50%)</option>
                  </select>
                </div>
                <div className="md:col-span-5 flex justify-end">
                  <Button variant="outline" onClick={clearFilters} size="sm">
                    Effacer les filtres
                  </Button>
                </div>
              </div>
            )}
          </CardHeader>
          
          <CardContent>
            {error ? (
              <div className="text-center py-8">
                <p className="text-red-500 mb-4">{error}</p>
                <Button onClick={fetchEtudiants} variant="outline">
                  Réessayer
                </Button>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Chargement des étudiants...</p>
                </div>
              </div>
            ) : (
              <EtudiantDataTable
                data={filteredEtudiants}
                loading={loading}
                onEdit={handleEditEtudiant}
                onView={handleViewEtudiant}
                onDelete={handleDeleteEtudiant}
                onManageConseiller={handleManageConseiller}
              />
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