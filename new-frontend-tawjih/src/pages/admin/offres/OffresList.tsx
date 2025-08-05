
import * as yup from 'yup';
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchOffres, createOffre, updateOffre, deleteOffre } from '../../../store/slices/offreSlice';
import type { Offre } from '../../../services/offreApi';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';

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

  useEffect(() => {
    dispatch(fetchOffres());
  }, [dispatch]);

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
      <div>
        <h1 className="text-2xl font-bold mb-4">{editingItem ? 'Modifier' : 'Ajouter'} une offre</h1>
        <CrudForm
          schema={schema}
          fields={fields as any}
          initialData={editingItem ? { ...editingItem, fonctionnalites: editingItem.fonctionnalites?.join(', ') } : {}}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={loading}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Liste des offres</h1>
        <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-primary text-white rounded-md">Nouvelle offre</button>
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <DataTable
        data={items}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable
        filterable
      />
    </div>
  );
};

export default AdminOffres;
