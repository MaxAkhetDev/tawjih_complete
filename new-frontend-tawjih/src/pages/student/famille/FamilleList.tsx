// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import { fetchParents, createParent, updateParent, deleteParent } from '../../../store/slices/parentmpSlice';

const schema = yup.object({
  nom: yup.string().required('Nom requis'),
  prenom: yup.string().required('Prénom requis'),
  profession: yup.string().required('Profession requise'),
  telephone: yup.string().required('Téléphone requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  relation: yup.string().required('Relation requise')
});

const FamilleList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.parentmp);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchParents());
  }, [dispatch]);

  const columns = [
    { key: 'nom', label: 'Nom', sortable: true },
    { key: 'prenom', label: 'Prénom', sortable: true },
    { key: 'relation', label: 'Relation', sortable: true },
    { key: 'profession', label: 'Profession', sortable: true },
    { key: 'telephone', label: 'Téléphone' },
    { key: 'email', label: 'Email' }
  ];

  const fields = [
    { name: 'nom', label: 'Nom', type: 'text', required: true },
    { name: 'prenom', label: 'Prénom', type: 'text', required: true },
    { name: 'relation', label: 'Relation', type: 'select', required: true, options: [
      { value: 'Père', label: 'Père' },
      { value: 'Mère', label: 'Mère' },
      { value: 'Tuteur', label: 'Tuteur' }
    ]},
    { name: 'profession', label: 'Profession', type: 'text', required: true },
    { name: 'telephone', label: 'Téléphone', type: 'tel', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true, fullWidth: true }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        await dispatch(updateParent({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createParent(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving parent:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
      try {
        await dispatch(deleteParent(id)).unwrap();
      } catch (error) {
        console.error('Error deleting parent:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {editingItem ? 'Modifier' : 'Ajouter'} un membre de la famille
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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Famille</h1>
          <p className="text-gray-600">Gérez les informations de votre famille</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un membre
        </button>
      </div>

      <DataTable
        data={items}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable={true}
        filterable={true}
      />
    </div>
  );
};

export default FamilleList;