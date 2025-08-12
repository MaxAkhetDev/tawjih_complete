// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Heart } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import { fetchLoisirs, createLoisir, updateLoisir, deleteLoisir } from '../../../store/slices/pratiqueSlice.ts';

const schema = yup.object({
  nom: yup.string().required('Nom du loisir requis'),
  type: yup.string().required('Type requis'),
  niveau: yup.string().required('Niveau requis'),
  duree: yup.string().required('Durée requise'),
  description: yup.string()
});

const LoisirssList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.pratique);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchLoisirs());
  }, [dispatch]);

  const columns = [
    { key: 'nom', label: 'Nom', sortable: true },
    { key: 'type', label: 'Type', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Sport' ? 'bg-green-100 text-green-800' :
        value === 'Musique' ? 'bg-purple-100 text-purple-800' :
        value === 'Art' ? 'bg-pink-100 text-pink-800' :
        value === 'Lecture' ? 'bg-blue-100 text-blue-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    )},
    { key: 'niveau', label: 'Niveau', sortable: true },
    { key: 'duree', label: 'Durée', sortable: true },
    { key: 'description', label: 'Description' }
  ];

  const fields = [
    { name: 'nom', label: 'Nom du loisir', type: 'text', required: true },
    { name: 'type', label: 'Type', type: 'select', required: true, options: [
      { value: 'Sport', label: 'Sport' },
      { value: 'Musique', label: 'Musique' },
      { value: 'Art', label: 'Art' },
      { value: 'Lecture', label: 'Lecture' },
      { value: 'Informatique', label: 'Informatique' },
      { value: 'Cuisine', label: 'Cuisine' },
      { value: 'Voyage', label: 'Voyage' },
      { value: 'Photographie', label: 'Photographie' },
      { value: 'Théâtre', label: 'Théâtre' },
      { value: 'Danse', label: 'Danse' }
    ]},
    { name: 'niveau', label: 'Niveau', type: 'select', required: true, options: [
      { value: 'Débutant', label: 'Débutant' },
      { value: 'Intermédiaire', label: 'Intermédiaire' },
      { value: 'Avancé', label: 'Avancé' },
      { value: 'Expert', label: 'Expert' },
      { value: 'Professionnel', label: 'Professionnel' }
    ]},
    { name: 'duree', label: 'Durée de pratique', type: 'text', required: true, placeholder: 'ex: 3 ans' },
    { name: 'description', label: 'Description', type: 'textarea', fullWidth: true, rows: 3 }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        await dispatch(updateLoisir({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createLoisir(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving loisir:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce loisir ?')) {
      try {
        await dispatch(deleteLoisir(id)).unwrap();
      } catch (error) {
        console.error('Error deleting loisir:', error);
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
            <Heart className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} un loisir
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
            <Heart className="h-6 w-6 mr-2" />
            Loisirs et activités
          </h1>
          <p className="text-gray-600">Gérez vos activités extrascolaires</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un loisir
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

export default LoisirssList;