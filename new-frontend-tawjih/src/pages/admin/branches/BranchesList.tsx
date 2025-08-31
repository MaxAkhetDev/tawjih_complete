import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchBranches, createBranche, updateBranche, deleteBranche } from '../../../store/slices/brancheSlice';
import type { Branche } from '../../../services/brancheApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus, BookOpen, Award, School, TrendingUp, Search, Filter, Users, Download } from 'lucide-react';


const schema = yup.object({
  nom_ar: yup.string().required('Nom (AR) requis'),
  nom_fr: yup.string().required('Nom (FR) requis'),
  description_fr: yup.string().required('Description (FR) requise'),
  description_ar: yup.string().required('Description (AR) requise'),
  niveau: yup.string().required('Niveau requis'),
  domaine_ar: yup.string().required('Domaine (AR) requis'),
  domaine_fr: yup.string().required('Domaine (FR) requis'),
  specialite_ar: yup.string().required('Spécialité (AR) requise'),
  specialite_fr: yup.string().required('Spécialité (FR) requise'),
});

const AdminBranches = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.branche);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Branche> | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [niveauFilter, setNiveauFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Branche | null>(null);

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  // Fonction d'export CSV
  const exportToCSV = () => {
    const headers = ['Nom (FR)', 'Nom (AR)', 'Niveau', 'Domaine (FR)', 'Spécialité (FR)', 'Date de création'];
    const csvData = filteredItems.map(item => [
      item.nom_fr,
      item.nom_ar,
      item.niveau,
      item.domaine_fr,
      item.specialite_fr,
      item.created_at ? new Date(item.created_at).toLocaleDateString('fr-FR') : ''
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'branches.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.nom_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nom_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.domaine_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.specialite_fr.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesNiveau = niveauFilter === 'all' || item.niveau === niveauFilter;
    
    return matchesSearch && matchesNiveau;
  });

  // Statistiques
  const stats = [
    { 
      label: 'Total Branches', 
      count: items.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: BookOpen
    },
    { 
      label: 'Licence', 
      count: items.filter(item => item.niveau.toLowerCase().includes('licence')).length, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: Award
    },
    { 
      label: 'Master', 
      count: items.filter(item => item.niveau.toLowerCase().includes('master')).length, 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: School
    },
    { 
      label: 'Domaines', 
      count: new Set(items.map(item => item.domaine_fr)).size, 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: TrendingUp
    }
  ];

  const columns = [
    { key: 'nom_fr', label: 'Nom (FR)', sortable: true },
    { key: 'niveau', label: 'Niveau', sortable: true },
    { key: 'domaine_fr', label: 'Domaine', sortable: true },
    { key: 'specialite_fr', label: 'Spécialité', sortable: true },
  ];

  const fields = [
    { name: 'nom_fr', label: 'Nom (FR)', type: 'text', required: true },
    { name: 'nom_ar', label: 'Nom (AR)', type: 'text', required: true },
    { name: 'description_fr', label: 'Description (FR)', type: 'text', required: true },
    { name: 'description_ar', label: 'Description (AR)', type: 'text', required: true },
    { name: 'niveau', label: 'Niveau', type: 'text', required: true },
    { name: 'domaine_fr', label: 'Domaine (FR)', type: 'text', required: true },
    { name: 'domaine_ar', label: 'Domaine (AR)', type: 'text', required: true },
    { name: 'specialite_fr', label: 'Spécialité (FR)', type: 'text', required: true },
    { name: 'specialite_ar', label: 'Spécialité (AR)', type: 'text', required: true },
  ];

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateBranche({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createBranche(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Branche) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleView = (item: Branche) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette branche ?')) {
      try {
        await dispatch(deleteBranche(id)).unwrap();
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
                  {editingItem ? 'Modifier' : 'Ajouter'} une branche
                </h1>
                <p className="text-orange-100 mt-1">
                  {editingItem ? 'Modifiez les informations de la branche' : 'Créez une nouvelle branche académique'}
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
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des branches</h1>
                <p className="text-orange-100 mt-1">Gérez la liste des branches académiques et leurs informations</p>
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
                Nouvelle branche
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
              placeholder="Rechercher par nom, domaine ou spécialité..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={niveauFilter}
              onChange={(e) => setNiveauFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Tous les niveaux</option>
              <option value="Licence">Licence</option>
              <option value="Master">Master</option>
              <option value="Doctorat">Doctorat</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredItems.length} branche{filteredItems.length > 1 ? 's' : ''} 
            {searchTerm || niveauFilter !== 'all' ? ' trouvée(s)' : ' au total'}
          </span>
          {(searchTerm || niveauFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setNiveauFilter('all');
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
          onView={handleView}
          onDelete={handleDelete}
          searchable={false}
          filterable={false}
        />
      </div>

      {/* Modal de visualisation */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Détails de la branche</h3>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                  <label className="text-sm font-semibold text-blue-800">Nom Français</label>
                  <p className="text-lg font-medium text-blue-900">{viewingItem.nom_fr}</p>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <label className="text-sm font-semibold text-green-800">Nom Arabe</label>
                  <p className="text-lg font-medium text-green-900">{viewingItem.nom_ar}</p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                  <label className="text-sm font-semibold text-purple-800">Niveau</label>
                  <p className="text-lg font-medium text-purple-900">{viewingItem.niveau}</p>
                </div>
                
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                  <label className="text-sm font-semibold text-orange-800">Domaine (FR)</label>
                  <p className="text-lg font-medium text-orange-900">{viewingItem.domaine_fr}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                  <label className="text-sm font-semibold text-indigo-800">Description Française</label>
                  <p className="text-gray-700 mt-2">{viewingItem.description_fr}</p>
                </div>
                
                <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-4 rounded-lg border border-pink-200">
                  <label className="text-sm font-semibold text-pink-800">Description Arabe</label>
                  <p className="text-gray-700 mt-2">{viewingItem.description_ar}</p>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                  <label className="text-sm font-semibold text-yellow-800">Spécialité</label>
                  <p className="text-gray-700 mt-2">
                    <span className="font-medium">FR:</span> {viewingItem.specialite_fr}<br/>
                    <span className="font-medium">AR:</span> {viewingItem.specialite_ar}
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-semibold text-gray-800">Informations</label>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-700">ID: #{viewingItem.id}</p>
                    {viewingItem.created_at && (
                      <p className="text-sm text-gray-700">
                        Créé le: {new Date(viewingItem.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                    {viewingItem.updated_at && (
                      <p className="text-sm text-gray-700">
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

export default AdminBranches;
