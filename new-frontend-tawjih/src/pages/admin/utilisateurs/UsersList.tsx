// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Users, UserCheck, UserX } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchUsers, createUser, updateUser, deleteUser, updateStatut } from '../../../store/slices/userSlice';

const schema = yup.object({
  nom: yup.string().required('Nom requis'),
  prenom: yup.string().required('Prénom requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  role: yup.string().required('Rôle requis'),
  password: yup.string().min(6, 'Mot de passe minimum 6 caractères')
});

const UsersList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.user);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const columns = [
    { key: 'nom', label: 'Nom', sortable: true },
    { key: 'prenom', label: 'Prénom', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Rôle', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'admin' ? 'bg-red-100 text-red-800' :
        value === 'employee' ? 'bg-blue-100 text-blue-800' :
        value === 'secretaire' ? 'bg-purple-100 text-purple-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value.charAt(0).toUpperCase() + value.slice(1)}
      </span>
    )},
    { key: 'statut', label: 'Statut', render: (value) => (
      <StatusBadge status={value} type="abonnement" />
    )},
    { key: 'dateCreation', label: 'Date de création', sortable: true, render: (value) => 
      new Date(value).toLocaleDateString('fr-FR')
    }
  ];

  const fields = [
    { name: 'nom', label: 'Nom', type: 'text', required: true },
    { name: 'prenom', label: 'Prénom', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'role', label: 'Rôle', type: 'select', required: true, options: [
      { value: 'admin', label: 'Administrateur' },
      { value: 'employee', label: 'Employé' },
      { value: 'secretaire', label: 'Secrétaire' }
    ]},
    { name: 'password', label: 'Mot de passe', type: 'password', required: !editingItem }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        const updateData = { ...data };
        if (!data.password) delete updateData.password;
        await dispatch(updateUser({ id: editingItem.id, data: updateData })).unwrap();
      } else {
        await dispatch(createUser(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem({ ...item, password: '' }); // Don't show existing password
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await dispatch(deleteUser(id)).unwrap();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleToggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'Actif' ? 'Suspendu' : 'Actif';
    dispatch(updateStatut({ id, statut: newStatus }));
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const customActions = (item) => (
    <button
      onClick={() => handleToggleStatus(item.id, item.statut)}
      className={`p-1 transition-colors ${
        item.statut === 'Actif' 
          ? 'text-red-600 hover:text-red-800' 
          : 'text-green-600 hover:text-green-800'
      }`}
      title={item.statut === 'Actif' ? 'Suspendre' : 'Activer'}
    >
      {item.statut === 'Actif' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
    </button>
  );

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} un utilisateur
          </h1>
        </div>
        
        <CrudForm
          schema={schema}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          initialData={editingItem}
          fields={fields}
          isLoading={loading}
        />
      </div>
    );
  }

  const roleStats = [
    { label: 'Administrateurs', count: items.filter(u => u.role === 'admin').length, color: 'text-red-600' },
    { label: 'Employés', count: items.filter(u => u.role === 'employee').length, color: 'text-blue-600' },
    { label: 'Secrétaires', count: items.filter(u => u.role === 'secretaire').length, color: 'text-purple-600' },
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

      <DataTable
        data={items}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable={true}
        filterable={true}
        customActions={customActions}
      />
    </div>
  );
};

export default UsersList;