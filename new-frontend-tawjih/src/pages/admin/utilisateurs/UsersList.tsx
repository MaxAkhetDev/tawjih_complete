
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { Plus, Users, Search, Filter, UserX, Shield, Briefcase, UserCog, TrendingUp, Edit2 } from 'lucide-react';
import * as yup from 'yup';
import UserDataTable from '../../../components/ui/UserDataTable';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import { fetchUsers, createUser, updateUser, deleteUser } from '../../../store/slices/userSlice';
import type { User } from '../../../services/userApi';
import { RootState } from '../../../store/hooks.ts';

const getSchema = (isEdit: boolean) =>
  yup.object({
    first_name: yup.string().required('Prénom requis'),
    last_name: yup.string().required('Nom requis'),
    tel: yup.string().required('Téléphone requis'),
    email: yup.string().email('Email invalide').required('Email requis'),
    role: yup.string().required('Rôle requis'),
    password: isEdit
      ? yup.string().min(6, 'Mot de passe minimum 6 caractères')
      : yup.string().required('Mot de passe requis').min(6, 'Mot de passe minimum 6 caractères'),
    password_confirmation: yup.string().when('password', (password, schema) =>
      password && password.length > 0
        ? schema.oneOf([yup.ref('password')], 'Les mots de passe ne correspondent pas').required('Confirmation requise')
        : schema.notRequired()
    )
  });

const UsersList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((state: RootState) => state.user);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<User> | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const columns: import('../../../components/ui/UserDataTable').UserDataTableColumn[] = [
    { key: 'first_name', label: 'Prénom', sortable: true },
    { key: 'last_name', label: 'Nom', sortable: true },
    { key: 'tel', label: 'Téléphone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Rôle', sortable: true, render: (value: User['role']) => (
      <div className="flex items-center gap-2">
        {value === 'admin' && <Shield className="h-4 w-4 text-red-500" />}
        {value === 'employee' && <Briefcase className="h-4 w-4 text-blue-500" />}
        {value === 'secretaire' && <UserCog className="h-4 w-4 text-purple-500" />}
        {!value && <UserX className="h-4 w-4 text-gray-400" />}
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
          value === 'admin' ? 'bg-red-50 text-red-700 border-red-200' :
          value === 'employee' ? 'bg-blue-50 text-blue-700 border-blue-200' :
          value === 'secretaire' ? 'bg-purple-50 text-purple-700 border-purple-200' :
          'bg-gray-50 text-gray-600 border-gray-200'
        }`}>
          {value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Non assigné'}
        </span>
      </div>
    )},
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: User['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: User['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    { name: 'first_name', label: 'Prénom', type: 'text', required: true },
    { name: 'last_name', label: 'Nom', type: 'text', required: true },
    { name: 'tel', label: 'Téléphone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'role', label: 'Rôle', type: 'select', required: true, options: [
      { value: 'admin', label: 'Administrateur' },
      { value: 'employee', label: 'Employé' },
      { value: 'secretaire', label: 'Secrétaire' },
      { value: 'etudiant', label: 'Étudiant' }
    ]},
    { name: 'password', label: 'Mot de passe', type: 'password', required: !editingItem },
    { name: 'password_confirmation', label: 'Confirmation du mot de passe', type: 'password', required: false, showIf: (values: any) => !!values.password }
  ];

  // Filtrage des utilisateurs
  const filteredUsers = items.filter(user => {
    const matchesSearch = !searchTerm || 
      user.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.tel?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter || (roleFilter === 'unassigned' && !user.role);
    
    return matchesSearch && matchesRole;
  });

  const handleSubmit = async (data: any) => {
    try {
      let submitData = { ...data };
      if (!data.password) {
        delete submitData.password;
        delete submitData.password_confirmation;
      }
      if (editingItem && editingItem.id) {
        await dispatch(updateUser({ id: editingItem.id, data: submitData })).unwrap();
      } else {
        await dispatch(createUser(submitData)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleEdit = (item: User) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const [selectedUser, setSelectedUser] = useState<User | null>(null);


  const handleShowUser = (user: User) => {
    setSelectedUser(user);
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await dispatch(deleteUser(id)).unwrap();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  // Suppression de la gestion du statut car non présente dans le modèle User
  // const handleToggleStatus = ...

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(undefined);
  };

  // Suppression des customActions liés au statut
  //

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
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  {isEdit ? 'Modifier' : 'Ajouter'} un utilisateur
                </h1>
                <p className="text-gray-600 mt-1">
                  {isEdit ? 'Modifiez les informations de l\'utilisateur' : 'Créez un nouveau compte utilisateur'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CrudForm
            schema={getSchema(isEdit)}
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

  const roleStats = [
    { 
      label: 'Administrateurs', 
      count: items.filter(u => u.role === 'admin').length, 
      color: 'text-red-600',
      bgColor: 'bg-gradient-to-r from-red-500 to-red-600',
      icon: Shield
    },
    { 
      label: 'Employés', 
      count: items.filter(u => u.role === 'employee').length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: Briefcase
    },
    { 
      label: 'Secrétaires', 
      count: items.filter(u => u.role === 'secretaire').length, 
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: UserCog
    },
    { 
      label: 'Non Assignés', 
      count: items.filter(u => !u.role).length, 
      color: 'text-gray-600',
      bgColor: 'bg-gradient-to-r from-gray-500 to-gray-600',
      icon: UserX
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
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des utilisateurs</h1>
                <p className="text-orange-100 mt-1">Gérez les comptes administrateur, employé et secrétaire</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
            >
              <Plus className="h-5 w-5 mr-2" />
              Nouvel utilisateur
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques améliorées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {roleStats.map((stat, index) => {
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
              placeholder="Rechercher par nom, prénom, email ou téléphone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          {/* Filtre par rôle */}
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Tous les rôles</option>
              <option value="admin">Administrateurs</option>
              <option value="employee">Employés</option>
              <option value="secretaire">Secrétaires</option>
              <option value="unassigned">Non assignés</option>
            </select>
          </div>
        </div>
        
        {/* Résultats de recherche */}
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''} 
            {searchTerm || roleFilter !== 'all' ? ' trouvé(s)' : ' au total'}
          </span>
          {(searchTerm || roleFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setRoleFilter('all');
              }}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Tableau des données */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <UserDataTable
          data={filteredUsers}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onShowDetails={handleShowUser}
          hideSearch={true}
        />
      </div>

{selectedUser && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-md w-full mx-4 relative animate-slide-up">
      <button
        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-200"
        onClick={() => setSelectedUser(null)}
        title="Fermer"
      >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="6" y1="18" x2="18" y2="6" />
        </svg>
      </button>
      
      {/* Header de la modal */}
      <div className="flex items-center mb-6">
        <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl mr-4">
          {selectedUser.role === 'admin' && <Shield className="h-8 w-8 text-white" />}
          {selectedUser.role === 'employee' && <Briefcase className="h-8 w-8 text-white" />}
          {selectedUser.role === 'secretaire' && <UserCog className="h-8 w-8 text-white" />}
          {!selectedUser.role && <UserX className="h-8 w-8 text-white" />}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Détails utilisateur</h2>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
            selectedUser.role === 'admin' ? 'bg-red-50 text-red-700 border-red-200' :
            selectedUser.role === 'employee' ? 'bg-blue-50 text-blue-700 border-blue-200' :
            selectedUser.role === 'secretaire' ? 'bg-purple-50 text-purple-700 border-purple-200' :
            'bg-gray-50 text-gray-600 border-gray-200'
          }`}>
            {selectedUser.role ? selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1) : 'Non assigné'}
          </span>
        </div>
      </div>
      
      {/* Informations détaillées */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Prénom</span>
            <span className="block text-base font-semibold text-gray-900">{selectedUser.first_name}</span>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Nom</span>
            <span className="block text-base font-semibold text-gray-900">{selectedUser.last_name}</span>
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Email</span>
          <span className="block text-base font-semibold text-gray-900 break-all">{selectedUser.email}</span>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Téléphone</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.tel}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Créé le</span>
            <span className="block text-sm font-medium text-gray-700">
              {selectedUser.created_at ? new Date(selectedUser.created_at).toLocaleDateString('fr-FR') : 'N/A'}
            </span>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="block text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Modifié le</span>
            <span className="block text-sm font-medium text-gray-700">
              {selectedUser.updated_at ? new Date(selectedUser.updated_at).toLocaleDateString('fr-FR') : 'N/A'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex gap-3 mt-8">
        <button
          className="flex-1 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
          onClick={() => {
            setSelectedUser(null);
            handleEdit(selectedUser);
          }}
        >
          <Edit2 className="h-4 w-4 inline mr-2" />
          Modifier
        </button>
        <button
          className="py-3 px-4 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-all duration-200"
          onClick={() => setSelectedUser(null)}
        >
          Fermer
        </button>
      </div>
    </div>
    
    {/* Animations CSS améliorées */}
    <style>{`
      .animate-fade-in { 
        animation: fadeIn 0.3s ease-out; 
      }
      .animate-slide-up { 
        animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
      }
      @keyframes fadeIn { 
        from { opacity: 0; } 
        to { opacity: 1; } 
      }
      @keyframes slideUp { 
        from { 
          transform: translateY(60px) scale(0.95); 
          opacity: 0; 
        } 
        to { 
          transform: translateY(0) scale(1); 
          opacity: 1; 
        } 
      }
    `}</style>
  </div>
)}
    </div>
  );
};

export default UsersList;