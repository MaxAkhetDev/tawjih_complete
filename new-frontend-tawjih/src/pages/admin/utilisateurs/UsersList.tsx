
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { Plus, Users } from 'lucide-react';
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

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const columns: import('../../../components/ui/UserDataTable').UserDataTableColumn[] = [
    { key: 'first_name', label: 'Prénom', sortable: true },
    { key: 'last_name', label: 'Nom', sortable: true },
    { key: 'tel', label: 'Téléphone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Rôle', sortable: true, render: (value: User['role']) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'admin' ? 'bg-red-100 text-red-800' :
        value === 'employee' ? 'bg-blue-100 text-blue-800' :
        value === 'secretaire' ? 'bg-purple-100 text-purple-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value ? value.charAt(0).toUpperCase() + value.slice(1) : ''}
      </span>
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
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-2" />
            {isEdit ? 'Modifier' : 'Ajouter'} un utilisateur
          </h1>
        </div>
        <CrudForm
          schema={getSchema(isEdit)}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          initialData={editingItem || {}}
          fields={fields as any}
          isLoading={loading}
        />
      </div>
    );
  }

  const roleStats = [
    { label: 'Administrateurs', count: items.filter(u => u.role === 'admin').length, color: 'text-red-600' },
    { label: 'Employés', count: items.filter(u => u.role === 'employee').length, color: 'text-blue-600' },
    { label: 'Secrétaires', count: items.filter(u => u.role === 'secretaire').length, color: 'text-purple-600' },
    { label: 'Non Assignés', count: items.filter(u => u.role === null).length, color: 'text-purple-600' },
    { label: 'Total', count: items.length, color: 'text-gray-900' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-2" />
            Gestion des utilisateurs
          </h1>
          <p className="text-gray-600">Gérez les comptes administrateur, employé et secrétaire</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvel utilisateur
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {roleStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className={`text-lg font-bold ${stat.color}`}>
                  {stat.count}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

  <UserDataTable
    data={items}
    columns={columns}
    onEdit={handleEdit}
    onDelete={handleDelete}
    onShowDetails={handleShowUser}
  />

{selectedUser && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 animate-fade-in">
    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-8 min-w-[340px] relative animate-slide-up">
      <button
        className="absolute top-3 right-3 text-gray-400 hover:text-primary transition"
        onClick={() => setSelectedUser(null)}
        title="Fermer"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="6" y1="18" x2="18" y2="6" />
        </svg>
      </button>
      <div className="flex items-center mb-6">
        <Users className="h-10 w-10 text-primary mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-primary mb-1">Détails utilisateur</h2>
          <span className="text-sm text-gray-500">{selectedUser.role ? selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1) : ''}</span>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <span className="block text-xs text-gray-500">Prénom</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.first_name}</span>
        </div>
        <div>
          <span className="block text-xs text-gray-500">Nom</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.last_name}</span>
        </div>
        <div>
          <span className="block text-xs text-gray-500">Email</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.email}</span>
        </div>
        <div>
          <span className="block text-xs text-gray-500">Téléphone</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.tel}</span>
        </div>
        <div>
          <span className="block text-xs text-gray-500">Role</span>
          <span className="block text-base font-semibold text-gray-900">{selectedUser.role?selectedUser.role:"Non assigné"}</span>
        </div>
      </div>
      <button
        className="mt-8 w-full py-2 rounded-lg bg-primary text-white font-semibold hover:bg-primary-600 transition"
        onClick={() => setSelectedUser(null)}
      >
        Fermer
      </button>
    </div>
    {/* Animations CSS */}
    <style>{`
      .animate-fade-in { animation: fadeIn 0.2s; }
      .animate-slide-up { animation: slideUp 0.3s; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    `}</style>
  </div>
)}
    </div>
  );
};

export default UsersList;