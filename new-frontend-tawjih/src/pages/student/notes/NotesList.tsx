// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, FileText, BarChart3 } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import { fetchNotes, createNote, updateNote, deleteNote } from '../../../store/slices/noteSlice';

const schema = yup.object({
  matiere: yup.string().required('Matière requise'),
  note: yup.number().min(0).max(20).required('Note requise'),
  coefficient: yup.number().min(1).max(10).required('Coefficient requis'),
  semestre: yup.number().min(1).max(2).required('Semestre requis'),
  annee: yup.number().min(2000).max(new Date().getFullYear()).required('Année requise')
});

const NotesList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.note);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const columns = [
    { key: 'matiere', label: 'Matière', sortable: true },
    { key: 'note', label: 'Note', sortable: true, render: (value) => (
      <span className={`font-medium ${
        value >= 16 ? 'text-green-600' :
        value >= 14 ? 'text-blue-600' :
        value >= 10 ? 'text-yellow-600' :
        'text-red-600'
      }`}>
        {value}/20
      </span>
    )},
    { key: 'coefficient', label: 'Coefficient', sortable: true },
    { key: 'semestre', label: 'Semestre', sortable: true },
    { key: 'annee', label: 'Année', sortable: true }
  ];

  const fields = [
    { name: 'matiere', label: 'Matière', type: 'select', required: true, options: [
      { value: 'Mathématiques', label: 'Mathématiques' },
      { value: 'Physique-Chimie', label: 'Physique-Chimie' },
      { value: 'Sciences Naturelles', label: 'Sciences Naturelles' },
      { value: 'Français', label: 'Français' },
      { value: 'Anglais', label: 'Anglais' },
      { value: 'Arabe', label: 'Arabe' },
      { value: 'Histoire-Géographie', label: 'Histoire-Géographie' },
      { value: 'Philosophie', label: 'Philosophie' },
      { value: 'Éducation Islamique', label: 'Éducation Islamique' }
    ]},
    { name: 'note', label: 'Note (/20)', type: 'number', required: true },
    { name: 'coefficient', label: 'Coefficient', type: 'number', required: true },
    { name: 'semestre', label: 'Semestre', type: 'select', required: true, options: [
      { value: 1, label: 'Semestre 1' },
      { value: 2, label: 'Semestre 2' }
    ]},
    { name: 'annee', label: 'Année', type: 'number', required: true }
  ];

  const handleSubmit = async (data) => {
    try {
      if (editingItem) {
        await dispatch(updateNote({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createNote(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette note ?')) {
      try {
        await dispatch(deleteNote(id)).unwrap();
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  // Calculate average
  const calculateAverage = () => {
    if (items.length === 0) return 0;
    
    const totalPoints = items.reduce((sum, note) => sum + (note.note * note.coefficient), 0);
    const totalCoefficients = items.reduce((sum, note) => sum + note.coefficient, 0);
    
    return totalCoefficients > 0 ? (totalPoints / totalCoefficients).toFixed(2) : 0;
  };

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <FileText className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} une note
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
            <FileText className="h-6 w-6 mr-2" />
            Notes
          </h1>
          <p className="text-gray-600">Gérez votre relevé de notes</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter une note
        </button>
      </div>

      {/* Statistics Card */}
      {items.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Moyenne générale</h3>
                <p className="text-sm text-gray-600">Calculée avec coefficients</p>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-3xl font-bold ${
                calculateAverage() >= 16 ? 'text-green-600' :
                calculateAverage() >= 14 ? 'text-blue-600' :
                calculateAverage() >= 10 ? 'text-yellow-600' :
                'text-red-600'
              }`}>
                {calculateAverage()}/20
              </div>
              <p className="text-sm text-gray-500">sur {items.length} matières</p>
            </div>
          </div>
        </div>
      )}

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

export default NotesList;