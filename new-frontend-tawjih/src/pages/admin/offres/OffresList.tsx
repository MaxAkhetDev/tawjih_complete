
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchOffres, createOffre, updateOffre, deleteOffre } from '../../../store/slices/offreSlice';
import type { Offre } from '../../../services/offreApi';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus, Tag, CheckCircle, DollarSign, TrendingUp, Search, Filter, Download, Clock, FileText, Calendar } from 'lucide-react';
// Pour récupérer l'utilisateur connecté
import { useSelector } from 'react-redux';

const schema = yup.object({
  titre: yup.string().required('Titre requis'),
  prix: yup.number().typeError('Prix requis').required('Prix requis'),
  fonctionnalites: yup.string().required('Fonctionnalités requises'),
  description: yup.string().required('Description requise'),
  duree: yup.number().nullable(),
  duree_unite: yup.string().nullable(),
  date_debut: yup.string().nullable(),
  is_active: yup.boolean().nullable(),
});

const fields = [
  { name: 'titre', label: 'Titre', type: 'text', required: true },
  { name: 'prix', label: 'Prix', type: 'number', required: true },
  { name: 'fonctionnalites', label: 'Fonctionnalités (séparées par virgule)', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'duree', label: 'Durée', type: 'number', required: false },
  { 
    name: 'duree_unite', 
    label: 'Unité de durée', 
    type: 'select', 
    required: false, 
    options: [
      { value: 'jour', label: 'Jour(s)' },
      { value: 'semaine', label: 'Semaine(s)' },
      { value: 'mois', label: 'Mois' },
      { value: 'annee', label: 'Année(s)' },
    ]
  },
  { name: 'date_debut', label: 'Date de début', type: 'date', required: false },
  { name: 'is_active', label: 'Active', type: 'checkbox', required: false },
];

const columns: DataTableColumn<Offre>[] = [
  { key: 'titre', label: 'Titre', sortable: true },
  { key: 'prix', label: 'Prix', sortable: true },
  { key: 'fonctionnalites', label: 'Fonctionnalités', render: (v) => Array.isArray(v) ? v.join(', ') : String(v) },
  { key: 'description', label: 'Description' },
  { key: 'duree', label: 'Durée' },
  { key: 'duree_unite', label: 'Unité' },
  { key: 'date_debut', label: 'Début' },
  { key: 'is_active', label: 'Active', render: (v) => v ? 'Oui' : 'Non' },
];


const AdminOffres = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.offre);
  const { user } = useSelector((state: any) => state.auth);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Offre | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Offre | null>(null);

  useEffect(() => {
    dispatch(fetchOffres());
  }, [dispatch]);

  // Fonction d'export CSV
  const exportToCSV = () => {
    const headers = ['Titre', 'Prix', 'Description', 'Durée', 'Unité', 'Date Début', 'Statut', 'Fonctionnalités'];
    const csvData = filteredItems.map(item => [
      item.titre,
      `${item.prix} DH`,
      item.description,
      item.duree || '',
      item.duree_unite || '',
      item.date_debut || '',
      item.is_active ? 'Active' : 'Inactive',
      Array.isArray(item.fonctionnalites) ? item.fonctionnalites.join('; ') : String(item.fonctionnalites)
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'offres.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtrage des offres
  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && item.is_active) ||
      (statusFilter === 'inactive' && !item.is_active);
    
    return matchesSearch && matchesStatus;
  });

  // Statistiques
  const stats = [
    { 
      label: 'Total Offres', 
      count: items.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: Tag
    },
    { 
      label: 'Offres Actives', 
      count: items.filter(item => item.is_active).length, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: CheckCircle
    },
    { 
      label: 'Prix Moyen', 
      count: items.length > 0 ? `${Math.round(items.reduce((sum, item) => sum + item.prix, 0) / items.length)} DH` : '0 DH', 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: DollarSign
    },
    { 
      label: 'Nouvelles (30j)', 
      count: items.filter(item => {
        const created = new Date(item.created_at || '');
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - created.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 30;
      }).length, 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: Calendar
    }
  ];

  const handleSubmit = async (data: Partial<Offre>) => {
    try {
      // Conversion des fonctionnalités en tableau si string
      if (typeof data.fonctionnalites !== 'undefined' && data.fonctionnalites !== null) {
        if (typeof data.fonctionnalites === 'string') {
          data.fonctionnalites = (data.fonctionnalites as string).split(',').map((f: string) => f.trim());
        }
      } else {
        data.fonctionnalites = [];
      }
      // Injection automatique du user_id lors de la création
      if (!editingItem && user && user.id) {
        data.user_id = user.id;
      }
      if (editingItem) {
        await dispatch(updateOffre({ id: String(editingItem.id), data })).unwrap();
      } else {
        await dispatch(createOffre(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (e) {}
  };

  const handleEdit = (item: Offre) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleView = (item: Offre) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string | number) => {
    if (window.confirm('Supprimer cette offre ?')) {
      try {
        await dispatch(deleteOffre(String(id))).unwrap();
      } catch (e) {}
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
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
                  {editingItem ? 'Modifier' : 'Ajouter'} une offre
                </h1>
                <p className="text-orange-100 mt-1">
                  {editingItem ? 'Modifiez les informations de l\'offre' : 'Créez une nouvelle offre commerciale'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CrudForm
            schema={schema}
            fields={fields as any}
            initialData={editingItem ? { ...editingItem, fonctionnalites: editingItem.fonctionnalites?.join(', ') } : {}}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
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
                <Tag className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des offres</h1>
                <p className="text-orange-100 mt-1">Gérez la liste des offres commerciales et leurs tarifs</p>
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
                onClick={() => setShowForm(true)}
                className="flex items-center px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
              >
                <Plus className="h-5 w-5 mr-2" />
                Nouvelle offre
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
              placeholder="Rechercher par titre ou description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actives</option>
              <option value="inactive">Inactives</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredItems.length} offre{filteredItems.length > 1 ? 's' : ''} 
            {searchTerm || statusFilter !== 'all' ? ' trouvée(s)' : ' au total'}
          </span>
          {(searchTerm || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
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
          columns={columns}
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
              <h2 className="text-2xl font-bold">Détails de l'Offre</h2>
              <p className="text-orange-100 mt-1">Informations commerciales complètes</p>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Informations générales */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-5 border border-orange-100">
                  <h3 className="font-semibold text-lg text-orange-800 mb-4 flex items-center">
                    <Tag className="h-5 w-5 mr-2" />
                    Informations générales
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Titre:</span>
                      <span className="font-medium text-gray-900">{viewingItem.titre}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Prix:</span>
                      <span className="font-medium text-gray-900">{viewingItem.prix} DH</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Statut:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${viewingItem.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {viewingItem.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">ID:</span>
                      <span className="font-medium text-gray-900">{viewingItem.id}</span>
                    </div>
                  </div>
                </div>

                {/* Durée et période */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-100">
                  <h3 className="font-semibold text-lg text-blue-800 mb-4 flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Durée et période
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Durée:</span>
                      <span className="font-medium text-gray-900">
                        {viewingItem.duree || 'Non définie'} {viewingItem.duree_unite || ''}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Date de début:</span>
                      <span className="font-medium text-gray-900">
                        {viewingItem.date_debut 
                          ? new Date(viewingItem.date_debut).toLocaleDateString('fr-FR')
                          : 'Non définie'
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description complète */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border border-purple-100 lg:col-span-2">
                  <h3 className="font-semibold text-lg text-purple-800 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Description
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{viewingItem.description}</p>
                </div>

                {/* Fonctionnalités */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100 lg:col-span-2">
                  <h3 className="font-semibold text-lg text-green-800 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Fonctionnalités incluses
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(Array.isArray(viewingItem.fonctionnalites) 
                      ? viewingItem.fonctionnalites 
                      : (viewingItem.fonctionnalites as string)?.split(',') || []
                    ).map((fonctionnalite, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700">{String(fonctionnalite).trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Informations système */}
                <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg p-5 border border-gray-100 lg:col-span-2">
                  <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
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
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Créé par (ID):</span>
                        <span className="font-medium text-gray-900">{viewingItem.user_id || 'Non défini'}</span>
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

export default AdminOffres;
