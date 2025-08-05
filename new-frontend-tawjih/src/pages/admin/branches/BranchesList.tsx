import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchBranches, createBranche, updateBranche, deleteBranche } from '../../../store/slices/brancheSlice';
import type { Branche } from '../../../services/brancheApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus } from 'lucide-react';


const schema = yup.object({
  nom_ar: yup.string().required('Nom (AR) requis'),
  nom_fr: yup.string().required('Nom (FR) requis'),
  description_fr: yup.string().required('Description (FR) requise'),
  description_ar: yup.string().required('Description (AR) requise'),
  niveau: yup.string().required('Niveau requis'),
  domaine_ar: yup.string().required('Domaine (AR) requis'),
  domaine_fr: yup.string().required('Domaine (FR) requis'),
  specialite_ar: yup.string().required('Spécialité (AR) requise'),
  specialite_fr: yup.string().required('Spécialité (FR) requise'),
});

const AdminBranches = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.branche);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Branche> | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  const columns = [
    { key: 'nom_fr', label: 'Nom (FR)', sortable: true },
    { key: 'nom_ar', label: 'Nom (AR)', sortable: true },
    { key: 'niveau', label: 'Niveau', sortable: true },
    { key: 'domaine_fr', label: 'Domaine (FR)', sortable: true },
    { key: 'domaine_ar', label: 'Domaine (AR)', sortable: true },
    { key: 'specialite_fr', label: 'Spécialité (FR)', sortable: true },
    { key: 'specialite_ar', label: 'Spécialité (AR)', sortable: true },
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: Branche['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: Branche['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    { name: 'nom_fr', label: 'Nom (FR)', type: 'text', required: true },
    { name: 'nom_ar', label: 'Nom (AR)', type: 'text', required: true },
    { name: 'description_fr', label: 'Description (FR)', type: 'text', required: true },
    { name: 'description_ar', label: 'Description (AR)', type: 'text', required: true },
    { name: 'niveau', label: 'Niveau', type: 'text', required: true },
    { name: 'domaine_fr', label: 'Domaine (FR)', type: 'text', required: true },
    { name: 'domaine_ar', label: 'Domaine (AR)', type: 'text', required: true },
    { name: 'specialite_fr', label: 'Spécialité (FR)', type: 'text', required: true },
    { name: 'specialite_ar', label: 'Spécialité (AR)', type: 'text', required: true },
  ];

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateBranche({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createBranche(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Branche) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette branche ?')) {
      try {
        await dispatch(deleteBranche(id)).unwrap();
      } catch (err) {
        // Optionally handle error
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(undefined);
  };

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Plus className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} une branche
          </h1>
        </div>
        <CrudForm
          schema={schema}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          initialData={editingItem || {}}
          fields={fields as any}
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
            <Plus className="h-6 w-6 mr-2" />
            Gestion des branches
          </h1>
          <p className="text-gray-600">Gérez la liste des branches et leurs informations</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingItem(undefined); }}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle branche
        </button>
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <DataTable
        data={items}
        columns={columns as any}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable={true}
        filterable={true}
      />
    </div>
  );
};

export default AdminBranches;
