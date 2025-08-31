import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchVilles, createVille, updateVille, deleteVille } from '../../../store/slices/villeSlice';
import type { Ville } from '../../../services/villeApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus, MapPin, Globe, Navigation, TrendingUp, Search, Filter, Download } from 'lucide-react';


const schema = yup.object({
  nom_fr: yup.string().required('Nom (FR) requis'),
  nom_ar: yup.string().required('Nom (AR) requis'),
  region_fr: yup.string().required('Région (FR) requise'),
  region_ar: yup.string().required('Région (AR) requise'),
  pays_fr: yup.string().required('Pays (FR) requis'),
  pays_ar: yup.string().required('Pays (AR) requis'),
});

const AdminVilles = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.ville);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Ville> | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Ville | null>(null);

  useEffect(() => {
    dispatch(fetchVilles());
  }, [dispatch]);

  // Fonction d'export CSV
  const exportToCSV = () => {
    const headers = ['Nom (FR)', 'Nom (AR)', 'Région (FR)', 'Région (AR)', 'Pays (FR)', 'Pays (AR)', 'Date de création'];
    const csvData = filteredItems.map(item => [
      item.nom_fr,
      item.nom_ar,
      item.region_fr,
      item.region_ar,
      item.pays_fr,
      item.pays_ar,
      item.created_at ? new Date(item.created_at).toLocaleDateString('fr-FR') : ''
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'villes.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtrage des villes
  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.nom_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nom_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.region_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.pays_fr.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesRegion = regionFilter === 'all' || item.region_fr === regionFilter;
    
    return matchesSearch && matchesRegion;
  });

  // Obtenir toutes les régions uniques
  const uniqueRegions = Array.from(new Set(items.map(item => item.region_fr)));

  // Statistiques
  const stats = [
    { 
      label: 'Total Villes', 
      count: items.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: MapPin
    },
    { 
      label: 'Régions', 
      count: new Set(items.map(item => item.region_fr)).size, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: Navigation
    },
    { 
      label: 'Pays', 
      count: new Set(items.map(item => item.pays_fr)).size, 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: Globe
    },
    { 
      label: 'Mise à jour', 
      count: items.filter(item => {
        const today = new Date();
        const updatedAt = new Date(item.updated_at || item.created_at || '');
        const diffTime = Math.abs(today.getTime() - updatedAt.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 30;
      }).length, 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: TrendingUp
    }
  ];

  const columns = [
    { key: 'nom_fr', label: 'Nom (FR)', sortable: true },
    { key: 'nom_ar', label: 'Nom (AR)', sortable: true },
    { key: 'region_fr', label: 'Région (FR)', sortable: true },
    { key: 'region_ar', label: 'Région (AR)', sortable: true },
    { key: 'pays_fr', label: 'Pays (FR)', sortable: true },
    { key: 'pays_ar', label: 'Pays (AR)', sortable: true },
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: Ville['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: Ville['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    { name: 'nom_fr', label: 'Nom (FR)', type: 'text', required: true },
    { name: 'nom_ar', label: 'Nom (AR)', type: 'text', required: true },
    { name: 'region_fr', label: 'Région (FR)', type: 'text', required: true },
    { name: 'region_ar', label: 'Région (AR)', type: 'text', required: true },
    { name: 'pays_fr', label: 'Pays (FR)', type: 'text', required: true },
    { name: 'pays_ar', label: 'Pays (AR)', type: 'text', required: true },
  ];

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateVille({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createVille(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Ville) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleView = (item: Ville) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ville ?')) {
      try {
        await dispatch(deleteVille(id)).unwrap();
      } catch (err) {
        // Optionally handle error
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(undefined);
  };

  if (showForm) {
    return (
      <div className="space-y-6">
        {/* Header moderne */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">
                  {editingItem ? 'Modifier' : 'Ajouter'} une ville
                </h1>
                <p className="text-orange-100 mt-1">
                  {editingItem ? 'Modifiez les informations de la ville' : 'Créez une nouvelle ville'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CrudForm
            schema={schema}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            initialData={editingItem || {}}
            fields={fields as any}
            isLoading={loading}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header moderne avec gradient */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des villes</h1>
                <p className="text-orange-100 mt-1">Gérez la liste des villes et leurs informations géographiques</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={exportToCSV}
                className="flex items-center px-4 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium border border-orange-200"
              >
                <Download className="h-5 w-5 mr-2" />
                Exporter
              </button>
              <button
                onClick={() => { setShowForm(true); setEditingItem(undefined); }}
                className="flex items-center px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
              >
                <Plus className="h-5 w-5 mr-2" />
                Nouvelle ville
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 ${stat.bgColor} rounded-lg shadow-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color} group-hover:scale-105 transition-transform duration-200`}>
                      {stat.count}
                    </p>
                  </div>
                </div>
                <TrendingUp className="h-5 w-5 text-gray-400 group-hover:text-orange-500 transition-colors duration-200" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher par nom de ville, région ou pays..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Toutes les régions</option>
              {uniqueRegions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredItems.length} ville{filteredItems.length > 1 ? 's' : ''} 
            {searchTerm || regionFilter !== 'all' ? ' trouvée(s)' : ' au total'}
          </span>
          {(searchTerm || regionFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setRegionFilter('all');
              }}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-600 font-medium">{error}</div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <DataTable
          data={filteredItems}
          columns={columns as any}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
          searchable={false}
          filterable={false}
        />
      </div>

      {/* Modal de visualisation */}
      {viewingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-2xl">
              <h2 className="text-2xl font-bold">Détails de la Ville</h2>
              <p className="text-orange-100 mt-1">Informations géographiques complètes</p>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Informations générales */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-5 border border-orange-100">
                  <h3 className="font-semibold text-lg text-orange-800 mb-4 flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Informations générales
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Nom (FR):</span>
                      <span className="font-medium text-gray-900">{viewingItem.nom_fr}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Nom (AR):</span>
                      <span className="font-medium text-gray-900 text-right" dir="rtl">{viewingItem.nom_ar}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">ID:</span>
                      <span className="font-medium text-gray-900">{viewingItem.id}</span>
                    </div>
                  </div>
                </div>

                {/* Localisation géographique */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-100">
                  <h3 className="font-semibold text-lg text-blue-800 mb-4 flex items-center">
                    <Navigation className="h-5 w-5 mr-2" />
                    Localisation géographique
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Région (FR):</span>
                      <span className="font-medium text-gray-900">{viewingItem.region_fr}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Région (AR):</span>
                      <span className="font-medium text-gray-900 text-right" dir="rtl">{viewingItem.region_ar}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Pays (FR):</span>
                      <span className="font-medium text-gray-900">{viewingItem.pays_fr}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Pays (AR):</span>
                      <span className="font-medium text-gray-900 text-right" dir="rtl">{viewingItem.pays_ar}</span>
                    </div>
                  </div>
                </div>

                {/* Informations système */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100 lg:col-span-2">
                  <h3 className="font-semibold text-lg text-green-800 mb-4 flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Informations système
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Date de création:</span>
                        <span className="font-medium text-gray-900">
                          {viewingItem.created_at 
                            ? new Date(viewingItem.created_at).toLocaleDateString('fr-FR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })
                            : 'Non disponible'
                          }
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Dernière modification:</span>
                        <span className="font-medium text-gray-900">
                          {viewingItem.updated_at 
                            ? new Date(viewingItem.updated_at).toLocaleDateString('fr-FR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })
                            : 'Non disponible'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setViewingItem(null);
                    handleEdit(viewingItem);
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-medium"
                >
                  Modifier
                </button>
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

export default AdminVilles;
