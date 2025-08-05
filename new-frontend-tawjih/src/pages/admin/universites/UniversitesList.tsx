import * as yup from 'yup';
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
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { RootState } from '../../../store/hooks';
import { fetchUniversites, createUniversite, updateUniversite, deleteUniversite } from '../../../store/slices/universiteSlice';
import type { Universite } from '../../../services/universiteApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';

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
  { key: 'nom_ar', label: 'Nom (AR)', sortable: true },
  { key: 'tel', label: 'Téléphone' },
  { key: 'email', label: 'Email' },
  { key: 'duree_formation', label: 'Durée' },
  { key: 'tarif', label: 'Tarif' },
  { key: 'internat', label: 'Internat', render: (v) => v ? 'Oui' : 'Non' },
  { key: 'status', label: 'Statut', render: (v) => v === 'active' ? 'Active' : 'Inactive' },
];

const UniversitesList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector((state: RootState) => state.universite);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Universite | null>(null);

  useEffect(() => {
    dispatch(fetchUniversites());
  }, [dispatch]);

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
      <div>
        <h1 className="text-2xl font-bold mb-4">{editingItem ? 'Modifier' : 'Ajouter'} une université</h1>
        <CrudForm
          schema={schema}
          fields={fields as any}
          initialData={editingItem ?? {}}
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
        <h1 className="text-2xl font-bold">Liste des universités</h1>
        <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-primary text-white rounded-md">Nouvelle université</button>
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

export default UniversitesList;
