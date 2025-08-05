import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchOptions, createOption, updateOption, deleteOption } from '../../../store/slices/optionSlice';
import { fetchUniversites } from '../../../store/slices/universiteSlice';
import { fetchVilles } from '../../../store/slices/villeSlice';
import { fetchBranches } from '../../../store/slices/brancheSlice';
import type { Option } from '../../../services/optionApi';
import DataTable from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';
import { Plus } from 'lucide-react';


const schema = yup.object({
  ville_id: yup.string().required('Ville requise'),
  universite_id: yup.string().required('Université requise'),
  branche_id: yup.string().required('Branche requise'),
});

const AdminOptions = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.option);
  const { items: universites } = useAppSelector(state => state.universite);
  const { items: villes } = useAppSelector(state => state.ville);
  const { items: branches } = useAppSelector(state => state.branche);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Option> | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchOptions());
    dispatch(fetchUniversites());
    dispatch(fetchVilles());
    dispatch(fetchBranches());
  }, [dispatch]);

  const columns = [
    { key: 'universite_id', label: 'Université', sortable: true, render: (_: any, row: Option) => row.universite?.nom_fr || '' },
    { key: 'branche_id', label: 'Branche', sortable: true, render: (_: any, row: Option) => row.branche?.nom_fr || '' },
    { key: 'ville_id', label: 'Ville', sortable: true, render: (_: any, row: Option) => row.ville?.nom_fr || '' },
    { key: 'created_at', label: 'Créé le', sortable: true, render: (value: Option['created_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
    { key: 'updated_at', label: 'Modifié le', sortable: true, render: (value: Option['updated_at']) => value ? new Date(value).toLocaleDateString('fr-FR') : '' },
  ];

  const fields = [
    {
      name: 'universite_id',
      label: 'Université',
      type: 'select',
      required: true,
      options: universites.map(u => ({ value: String(u.id), label: u.nom_fr })),
    },
    {
      name: 'branche_id',
      label: 'Branche',
      type: 'select',
      required: true,
      options: branches.map(b => ({ value: b.id, label: b.nom_fr })),
    },
    {
      name: 'ville_id',
      label: 'Ville',
      type: 'select',
      required: true,
      options: villes.map(v => ({ value: v.id, label: v.nom_fr })),
    },
  ];

  const handleSubmit = async (data: any) => {
    try {
      if (editingItem && editingItem.id) {
        await dispatch(updateOption({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createOption(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(undefined);
    } catch (err) {
      // Optionally handle error
    }
  };

  const handleEdit = (item: Option) => {
    setEditingItem({ ...item });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette option ?')) {
      try {
        await dispatch(deleteOption(id)).unwrap();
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
            {editingItem ? 'Modifier' : 'Ajouter'} une option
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
            Gestion des options
          </h1>
          <p className="text-gray-600">Gérez la liste des options et leurs liaisons</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingItem(undefined); }}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle option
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


export default AdminOptions;
