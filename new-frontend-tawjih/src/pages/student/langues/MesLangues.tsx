// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Languages } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import LevelBadge from '../../../components/ui/LevelBadge.tsx';
import { fetchLangues, createLangue, updateLangue, deleteLangue } from '../../../store/slices/parleSlice.ts';

const schema = yup.object({
  langue: yup.string().required('Langue requise'),
  niveau: yup.string().required('Niveau requis'),
  certificat: yup.string(),
  score: yup.string()
});

const LanguesList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.parle);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchLangues());
  }, [dispatch]);

  const columns = [
    { key: 'langue', label: 'Langue', sortable: true },
    { key: 'niveau', label: 'Niveau', sortable: true, render: (value) => (
      <LevelBadge level={value} />
    )},
    { key: 'certificat', label: 'Certificat' },
    { key: 'score', label: 'Score' }
  ];

  const fields = [
    { name: 'langue', label: 'Langue', type: 'select', required: true, options: [
      { value: 'Anglais', label: 'Anglais' },
      { value: 'Français', label: 'Français' },
      { value: 'Espagnol', label: 'Espagnol' },
      { value: 'Allemand', label: 'Allemand' },
      { value: 'Italien', label: 'Italien' },
      { value: 'Chinois', label: 'Chinois' },
      { value: 'Japonais', label: 'Japonais' }
    ]},
    { name: 'niveau', label: 'Niveau', type: 'select', required: true, options: [
      { value: 'A1', label: 'A1 - Débutant' },
      { value: 'A2', label: 'A2 - Élémentaire' },
      { value: 'B1', label: 'B1 - Intermédiaire' },
      { value: 'B2', label: 'B2 - Intermédiaire supérieur' },
      { value: 'C1', label: 'C1 - Avancé' },
      { value: 'C2', label: 'C2 - Maîtrise' }
    ]},
    { name: 'certificat', label: 'Certificat', type: 'text' },
    { name: 'score', label: 'Score', type: 'text' }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        await dispatch(updateLangue({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createLangue(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving langue:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette langue ?')) {
      try {
        await dispatch(deleteLangue(id)).unwrap();
      } catch (error) {
        console.error('Error deleting langue:', error);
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
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Languages className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} une langue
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
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Languages className="h-6 w-6 mr-2" />
            Langues
          </h1>
          <p className="text-gray-600">Gérez vos compétences linguistiques</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter une langue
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

export default LanguesList;