import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { RootState } from '../../../store/hooks';
import { fetchUniversites, createUniversite, updateUniversite, deleteUniversite } from '../../../store/slices/universiteSlice';
import type { Universite } from '../../../services/universiteApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus, School, MapPin, Users, TrendingUp, Search, Filter, Building, Download } from 'lucide-react';

const schema = yup.object({
  abr: yup.string().required('Abréviation requise'),
  nom_fr: yup.string().required('Nom (FR) requis'),
  nom_ar: yup.string().required('Nom (AR) requis'),
  tel: yup.string().required('Téléphone requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  duree_formation: yup.string().required('Durée formation requise'),
  tarif: yup.number().typeError('Tarif requis').required('Tarif requis'),
  internat: yup.boolean().required('Internat requis'),
  status: yup.string().required('Statut requis'),
});

type Field = {
  name: string;
  label: string;
  type: string;
  required: boolean;
  options?: { value: string | number | boolean; label: string }[];
};

const fields: Field[] = [
  { name: 'abr', label: 'Abréviation', type: 'text', required: true },
  { name: 'nom_fr', label: 'Nom (FR)', type: 'text', required: true },
  { name: 'nom_ar', label: 'Nom (AR)', type: 'text', required: true },
  { name: 'tel', label: 'Téléphone', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'duree_formation', label: 'Durée formation', type: 'text', required: true },
  { name: 'tarif', label: 'Tarif', type: 'number', required: true },
  { name: 'internat', label: 'Internat', type: 'select', required: true, options: [
    { value: true, label: 'Oui' },
    { value: false, label: 'Non' },
  ]},
  { name: 'status', label: 'Statut', type: 'select', required: true, options: [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]},
];

import type { DataTableColumn } from '../../../components/ui/DataTable';

const columns: DataTableColumn<Universite>[] = [
  { key: 'abr', label: 'Abréviation', sortable: true },
  { key: 'nom_fr', label: 'Nom (FR)', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'tarif', label: 'Tarif' },
  { key: 'status', label: 'Statut', render: (v) => v === 'active' ? 'Active' : 'Inactive' },
];

const UniversitesList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector((state: RootState) => state.universite);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Universite | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewingItem, setViewingItem] = useState<Universite | null>(null);

  useEffect(() => {
    dispatch(fetchUniversites());
  }, [dispatch]);

  // Fonction d'export CSV
  const exportToCSV = () => {
    const headers = ['Abréviation', 'Nom (FR)', 'Nom (AR)', 'Email', 'Téléphone', 'Tarif', 'Durée Formation', 'Internat', 'Statut'];
    const csvData = filteredItems.map(item => [
      item.abr,
      item.nom_fr,
      item.nom_ar,
      item.email,
      item.tel,
      `${item.tarif} DH`,
      item.duree_formation,
      item.internat ? 'Oui' : 'Non',
      item.status === 'active' ? 'Active' : 'Inactive'
    ]);
    
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'universites.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtrage des universités
  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.nom_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nom_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.abr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Statistiques
  const stats = [
    { 
      label: 'Total Universités', 
      count: items.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: School
    },
    { 
      label: 'Actives', 
      count: items.filter(item => item.status === 'active').length, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: Building
    },
    { 
      label: 'Avec Internat', 
      count: items.filter(item => item.internat).length, 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: Users
    },
    { 
      label: 'Tarif Moyen', 
      count: items.length > 0 ? `${Math.round(items.reduce((sum, item) => sum + item.tarif, 0) / items.length)} DH` : '0 DH', 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: TrendingUp
    }
  ];

  const handleSubmit = async (data: Partial<Universite>) => {
    try {
      if (editingItem) {
        await dispatch(updateUniversite({ id: String(editingItem.id), data })).unwrap();
      } else {
        await dispatch(createUniversite(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (e) {
      // error handled by slice
    }
  };

  const handleEdit = (item: Universite) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleView = (item: Universite) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string | number) => {
    if (window.confirm('Supprimer cette université ?')) {
      try {
        await dispatch(deleteUniversite(String(id))).unwrap();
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
                  {editingItem ? 'Modifier' : 'Ajouter'} une université
                </h1>
                <p className="text-orange-100 mt-1">
                  {editingItem ? 'Modifiez les informations de l\'université' : 'Créez une nouvelle université'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CrudForm
            schema={schema}
            fields={fields as any}
            initialData={editingItem ?? {}}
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
                <School className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des universités</h1>
                <p className="text-orange-100 mt-1">Gérez la liste des universités et leurs informations</p>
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
                Nouvelle université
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
              placeholder="Rechercher par nom, abréviation ou email..."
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
            {filteredItems.length} université{filteredItems.length > 1 ? 's' : ''} 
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
          onView={handleView}
          onDelete={handleDelete}
          searchable={false}
          filterable={false}
        />
      </div>

      {/* Modal de visualisation */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Détails de l'université</h3>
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
                  <label className="text-sm font-semibold text-blue-800">Abréviation</label>
                  <p className="text-2xl font-bold text-blue-900">{viewingItem.abr}</p>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <label className="text-sm font-semibold text-green-800">Statut</label>
                  <p className={`text-lg font-medium ${viewingItem.status === 'active' ? 'text-green-900' : 'text-red-600'}`}>
                    {viewingItem.status === 'active' ? 'Active' : 'Inactive'}
                  </p>
                </div>
                
                <div className="md:col-span-2 bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                  <label className="text-sm font-semibold text-purple-800">Nom Français</label>
                  <p className="text-lg font-medium text-purple-900">{viewingItem.nom_fr}</p>
                </div>
                
                <div className="md:col-span-2 bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                  <label className="text-sm font-semibold text-orange-800">Nom Arabe</label>
                  <p className="text-lg font-medium text-orange-900">{viewingItem.nom_ar}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                  <label className="text-sm font-semibold text-indigo-800">Contact</label>
                  <div className="mt-2 space-y-2">
                    <p className="text-sm text-indigo-700">
                      <span className="font-medium">Email:</span> {viewingItem.email}
                    </p>
                    <p className="text-sm text-indigo-700">
                      <span className="font-medium">Téléphone:</span> {viewingItem.tel}
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-4 rounded-lg border border-pink-200">
                  <label className="text-sm font-semibold text-pink-800">Formation</label>
                  <div className="mt-2 space-y-2">
                    <p className="text-sm text-pink-700">
                      <span className="font-medium">Durée:</span> {viewingItem.duree_formation}
                    </p>
                    <p className="text-sm text-pink-700">
                      <span className="font-medium">Tarif:</span> {viewingItem.tarif} DH
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                  <label className="text-sm font-semibold text-yellow-800">Services</label>
                  <div className="mt-2">
                    <p className="text-sm text-yellow-700">
                      <span className="font-medium">Internat:</span> {viewingItem.internat ? 'Disponible' : 'Non disponible'}
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-semibold text-gray-800">Informations</label>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-700">ID: #{viewingItem.id}</p>
                    {(viewingItem as any).created_at && (
                      <p className="text-sm text-gray-700">
                        Créé le: {new Date((viewingItem as any).created_at).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                    {(viewingItem as any).updated_at && (
                      <p className="text-sm text-gray-700">
                        Modifié le: {new Date((viewingItem as any).updated_at).toLocaleDateString('fr-FR')}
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

export default UniversitesList;
