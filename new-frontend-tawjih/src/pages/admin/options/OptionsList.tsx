import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchOptions, createOption, updateOption, deleteOption } from '../../../store/slices/optionSlice';
import { fetchUniversites } from '../../../store/slices/universiteSlice';
import { fetchVilles } from '../../../store/slices/villeSlice';
import { fetchBranches } from '../../../store/slices/brancheSlice';
import type { Option } from '../../../services/optionApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus, Settings, School, MapPin, BookOpen, TrendingUp, Search, Filter, Download } from 'lucide-react';


const schema = yup.object({
  ville_id: yup.string().required('Ville requise'),
  universite_id: yup.string().required('Université requise'),
  branche_id: yup.string().required('Branche requise'),
});

const AdminOptions = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.option);
  const { items: universites } = useAppSelector(state => state.universite);
  const { items: villes } = useAppSelector(state => state.ville);
  const { items: branches } = useAppSelector(state => state.branche);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Option> | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [villeFilter, setVilleFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Option | null>(null);

  useEffect(() => {
    dispatch(fetchOptions());
    dispatch(fetchUniversites());
    dispatch(fetchVilles());
    dispatch(fetchBranches());
  }, [dispatch]);

  const columns = [
    { key: 'universite_id', label: 'Université', sortable: true, render: (_: any, row: Option) => row.universite?.nom_fr || '' },
    { key: 'branche_id', label: 'Branche', sortable: true, render: (_: any, row: Option) => row.branche?.nom_fr || '' },
    { key: 'ville_id', label: 'Ville', sortable: true, render: (_: any, row: Option) => row.ville?.nom_fr || '' },
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: Option['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: Option['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    {
      name: 'universite_id',
      label: 'Université',
      type: 'select',
      required: true,
      options: universites.map(u => ({ value: String(u.id), label: u.nom_fr })),
    },
    {
      name: 'branche_id',
      label: 'Branche',
      type: 'select',
      required: true,
      options: branches.map(b => ({ value: String(b.id), label: b.nom_fr })),
    },
    {
      name: 'ville_id',
      label: 'Ville',
      type: 'select',
      required: true,
      options: villes.map(v => ({ value: String(v.id), label: v.nom_fr })),
    },
  ];

  // Fonction d'export CSV
  const exportToCSV = () => {
    const headers = ['Université', 'Branche', 'Ville', 'Date de création'];
    const csvData = filteredOptions.map(option => [
      option.universite?.nom_fr || '',
      option.branche?.nom_fr || '',
      option.ville?.nom_fr || '',
      option.created_at ? new Date(option.created_at).toLocaleDateString('fr-FR') : ''
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'options.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const filteredOptions = items.filter(option => {
    const matchesSearch = !searchTerm || 
      option.universite?.nom_fr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.branche?.nom_fr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.ville?.nom_fr?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesVille = villeFilter === 'all' || String(option.ville_id) === villeFilter;
    
    return matchesSearch && matchesVille;
  });

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateOption({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createOption(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Option) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleView = (item: Option) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette option ?')) {
      try {
        await dispatch(deleteOption(id)).unwrap();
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
    const isEdit = !!editingItem && !!editingItem.id;
    return (
      <div className="space-y-6">
        {/* Header avec retour */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleCancel}
                className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-200"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg mr-3">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  {isEdit ? 'Modifier' : 'Ajouter'} une option
                </h1>
                <p className="text-gray-600 mt-1">
                  {isEdit ? 'Modifiez les informations de l\'option' : 'Créez une nouvelle option académique'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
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

  // Statistiques
  const stats = [
    { 
      label: 'Total Options', 
      count: items.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: Settings
    },
    { 
      label: 'Universités', 
      count: new Set(items.map(o => o.universite_id)).size, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: School
    },
    { 
      label: 'Branches', 
      count: new Set(items.map(o => o.branche_id)).size, 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: BookOpen
    },
    { 
      label: 'Villes', 
      count: new Set(items.map(o => o.ville_id)).size, 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: MapPin
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header moderne avec gradient */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des options</h1>
                <p className="text-orange-100 mt-1">Gérez la liste des options et leurs liaisons</p>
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
                Nouvelle option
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
          {/* Recherche */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher par université, branche ou ville..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          {/* Filtre par ville */}
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={villeFilter}
              onChange={(e) => setVilleFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Toutes les villes</option>
              {villes.map(ville => (
                <option key={ville.id} value={ville.id}>{ville.nom_fr}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Résultats de recherche */}
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredOptions.length} option{filteredOptions.length > 1 ? 's' : ''} 
            {searchTerm || villeFilter !== 'all' ? ' trouvée(s)' : ' au total'}
          </span>
          {(searchTerm || villeFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setVilleFilter('all');
              }}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-red-800 font-medium">{error}</span>
          </div>
        </div>
      )}

      {/* Tableau des données */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <DataTable
          data={filteredOptions}
          columns={columns as any}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          searchable={false}
          filterable={false}
        />
      </div>

      {/* Modal de visualisation */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Détails de l'option</h3>
              <button
                onClick={() => setViewingItem(null)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-all duration-200"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                  <label className="text-sm font-semibold text-blue-800">Université</label>
                  <p className="text-lg font-medium text-blue-900">{viewingItem.universite?.nom_fr || 'Non spécifiée'}</p>
                  <p className="text-sm text-blue-700">{viewingItem.universite?.nom_ar || ''}</p>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <label className="text-sm font-semibold text-green-800">Branche</label>
                  <p className="text-lg font-medium text-green-900">{viewingItem.branche?.nom_fr || 'Non spécifiée'}</p>
                  <p className="text-sm text-green-700">{viewingItem.branche?.nom_ar || ''}</p>
                  {viewingItem.branche?.niveau && (
                    <p className="text-sm text-green-600 mt-1">Niveau: {viewingItem.branche.niveau}</p>
                  )}
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                  <label className="text-sm font-semibold text-purple-800">Ville</label>
                  <p className="text-lg font-medium text-purple-900">{viewingItem.ville?.nom_fr || 'Non spécifiée'}</p>
                  <p className="text-sm text-purple-700">{viewingItem.ville?.nom_ar || ''}</p>
                  {viewingItem.ville?.region_fr && (
                    <p className="text-sm text-purple-600 mt-1">Région: {viewingItem.ville.region_fr}</p>
                  )}
                </div>
                
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                  <label className="text-sm font-semibold text-orange-800">Informations générales</label>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-orange-700">ID: #{viewingItem.id}</p>
                    {viewingItem.created_at && (
                      <p className="text-sm text-orange-700">
                        Créé le: {new Date(viewingItem.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                    {viewingItem.updated_at && (
                      <p className="text-sm text-orange-700">
                        Modifié le: {new Date(viewingItem.updated_at).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-8 space-x-3">
              <button
                onClick={() => {
                  setViewingItem(null);
                  handleEdit(viewingItem);
                }}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-medium"
              >
                Modifier
              </button>
              <button
                onClick={() => setViewingItem(null)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 font-medium"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default AdminOptions;
