// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Award } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import { fetchBaccalaureats, createBaccalaureat, updateBaccalaureat } from '../../../store/slices/baccalaureatSlice';

const schema = yup.object({
  serie: yup.string().required('Série requise'),
  mention: yup.string().required('Mention requise'),
  moyenne: yup.number().min(0).max(20).required('Moyenne requise'),
  annee: yup.number().min(2000).max(new Date().getFullYear()).required('Année requise'),
  etablissement: yup.string().required('Établissement requis'),
  ville: yup.string().required('Ville requise')
});

const BaccalaureatList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.baccalaureat);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchBaccalaureats());
  }, [dispatch]);

  const columns = [
    { key: 'serie', label: 'Série', sortable: true },
    { key: 'mention', label: 'Mention', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Très Bien' ? 'bg-green-100 text-green-800' :
        value === 'Bien' ? 'bg-blue-100 text-blue-800' :
        value === 'Assez Bien' ? 'bg-yellow-100 text-yellow-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    )},
    { key: 'moyenne', label: 'Moyenne', sortable: true, render: (value) => `${value}/20` },
    { key: 'annee', label: 'Année', sortable: true },
    { key: 'etablissement', label: 'Établissement' },
    { key: 'ville', label: 'Ville' }
  ];

  const fields = [
    { name: 'serie', label: 'Série', type: 'select', required: true, options: [
      { value: 'Sciences Mathématiques', label: 'Sciences Mathématiques' },
      { value: 'Sciences Physiques', label: 'Sciences Physiques' },
      { value: 'Sciences de la Vie et de la Terre', label: 'Sciences de la Vie et de la Terre' },
      { value: 'Sciences Économiques et Gestion', label: 'Sciences Économiques et Gestion' },
      { value: 'Lettres et Sciences Humaines', label: 'Lettres et Sciences Humaines' }
    ]},
    { name: 'mention', label: 'Mention', type: 'select', required: true, options: [
      { value: 'Passable', label: 'Passable' },
      { value: 'Assez Bien', label: 'Assez Bien' },
      { value: 'Bien', label: 'Bien' },
      { value: 'Très Bien', label: 'Très Bien' }
    ]},
    { name: 'moyenne', label: 'Moyenne (/20)', type: 'number', required: true },
    { name: 'annee', label: 'Année', type: 'number', required: true },
    { name: 'etablissement', label: 'Établissement', type: 'text', required: true },
    { name: 'ville', label: 'Ville', type: 'text', required: true }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        await dispatch(updateBaccalaureat({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createBaccalaureat(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving baccalaureat:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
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
            <Award className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} les informations du baccalauréat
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
            <Award className="h-6 w-6 mr-2" />
            Baccalauréat
          </h1>
          <p className="text-gray-600">Informations sur votre diplôme du baccalauréat</p>
        </div>
        {items.length === 0 && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ajouter le baccalauréat
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <DataTable
          data={items}
          columns={columns}
          onEdit={handleEdit}
          searchable={true}
          filterable={true}
        />
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucune information sur le baccalauréat
          </h3>
          <p className="text-gray-600 mb-4">
            Ajoutez les informations de votre diplôme du baccalauréat
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ajouter le baccalauréat
          </button>
        </div>
      )}
    </div>
  );
};

export default BaccalaureatList;