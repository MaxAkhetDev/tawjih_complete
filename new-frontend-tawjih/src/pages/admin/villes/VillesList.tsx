import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchVilles, createVille, updateVille, deleteVille } from '../../../store/slices/villeSlice';
import type { Ville } from '../../../services/villeApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus } from 'lucide-react';


const schema = yup.object({
  nom_fr: yup.string().required('Nom (FR) requis'),
  nom_ar: yup.string().required('Nom (AR) requis'),
  region_fr: yup.string().required('Région (FR) requise'),
  region_ar: yup.string().required('Région (AR) requise'),
  pays_fr: yup.string().required('Pays (FR) requis'),
  pays_ar: yup.string().required('Pays (AR) requis'),
});

const AdminVilles = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.ville);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Ville> | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchVilles());
  }, [dispatch]);

  const columns = [
    { key: 'nom_fr', label: 'Nom (FR)', sortable: true },
    { key: 'nom_ar', label: 'Nom (AR)', sortable: true },
    { key: 'region_fr', label: 'Région (FR)', sortable: true },
    { key: 'region_ar', label: 'Région (AR)', sortable: true },
    { key: 'pays_fr', label: 'Pays (FR)', sortable: true },
    { key: 'pays_ar', label: 'Pays (AR)', sortable: true },
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: Ville['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: Ville['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    { name: 'nom_fr', label: 'Nom (FR)', type: 'text', required: true },
    { name: 'nom_ar', label: 'Nom (AR)', type: 'text', required: true },
    { name: 'region_fr', label: 'Région (FR)', type: 'text', required: true },
    { name: 'region_ar', label: 'Région (AR)', type: 'text', required: true },
    { name: 'pays_fr', label: 'Pays (FR)', type: 'text', required: true },
    { name: 'pays_ar', label: 'Pays (AR)', type: 'text', required: true },
  ];

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateVille({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createVille(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Ville) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ville ?')) {
      try {
        await dispatch(deleteVille(id)).unwrap();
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
            {editingItem ? 'Modifier' : 'Ajouter'} une ville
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
            Gestion des villes
          </h1>
          <p className="text-gray-600">Gérez la liste des villes et leurs informations</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingItem(undefined); }}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle ville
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

export default AdminVilles;
