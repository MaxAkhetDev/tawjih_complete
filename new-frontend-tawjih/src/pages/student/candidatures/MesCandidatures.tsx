
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store.ts';
import { Plus, Send, Eye } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';

import { fetchCandidatures, createCandidature, updateCandidature, deleteCandidature } from '../../../store/slices/candidatureSlice.ts';
import { fetchUniversites } from '../../../store/slices/universiteSlice.ts';
import { fetchOptions } from '../../../store/slices/optionSlice.ts';
import { RootState } from '../../../store/hooks.ts';
import type { Candidature } from '../../../models/Candidature.ts';
import type { Universite } from '../../../models/Universite.ts';
import type { Option } from '../../../services/optionApi.ts';
import type { DataTableColumn } from '../../../components/ui/DataTable.tsx';

const schema = yup.object({
  universiteId: yup.string().required('Université requise'),
  optionId: yup.string().required('Option requise'),
  documents: yup.array().min(1, 'Au moins un document requis'),
  commentaire: yup.string()
});

const CandidaturesList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((state: RootState) => state.candidature);
  const { items: universites } = useSelector((state: RootState) => state.universite);
  const { items: options } = useSelector((state: RootState) => state.option);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Candidature | null>(null);
  const [viewingItem, setViewingItem] = useState<Candidature | null>(null);

  useEffect(() => {
    dispatch(fetchCandidatures());
    dispatch(fetchUniversites());
    dispatch(fetchOptions());
  }, [dispatch]);

  const columns: DataTableColumn<Candidature>[] = [
    { key: 'universite_id', label: 'Université', sortable: true, render: (value) => {
      const universite = universites.find((u: Universite) => String(u.id) === String(value));
      return universite ? universite.nom_fr : 'N/A';
    }},
    { key: 'offre_id', label: 'Option', sortable: true, render: (value) => {
      const option = options.find((o: Option) => String(o.id) === String(value));
      return option && option.branche ? option.branche.nom_fr : 'N/A';
    }},
    { key: 'statut', label: 'Statut', render: (value) => (
      value ? <StatusBadge status={value as string} type="candidature" /> : ''
    )},
    { key: 'created_at', label: 'Date de création', sortable: true, render: (value) => 
      value && typeof value === 'string' ? new Date(value).toLocaleDateString('fr-FR') : ''
    },
    { key: 'documents', label: 'Documents', render: (value) => 
      Array.isArray(value) ? `${value.length} document(s)` : '0 document'
    }
  ];

  const fields: any = [
    { name: 'universite_id', label: 'Université', type: 'select', required: true, options: 
      universites.map((u: Universite) => ({ value: u.id, label: u.nom_fr }))
    },
    { name: 'offre_id', label: 'Option/Formation', type: 'select', required: true, options: 
      options.map((o: Option) => ({ value: o.id, label: o.branche?.nom_fr || '' }))
    },
    { name: 'documents', label: 'Documents requis', type: 'select', multiple: true, required: true, options: [
      { value: 'CV', label: 'CV' },
      { value: 'Lettre de motivation', label: 'Lettre de motivation' },
      { value: 'Relevé de notes', label: 'Relevé de notes' },
      { value: 'Certificats', label: 'Certificats' },
      { value: 'Photo d\'identité', label: 'Photo d\'identité' }
    ]},
    { name: 'commentaire', label: 'Commentaire/Motivation', type: 'textarea', fullWidth: true, rows: 4 }
  ];

  const handleSubmit = async (data: Partial<Candidature>) => {
    try {
      if (editingItem) {
        await dispatch(updateCandidature({ id: editingItem.id, data })).unwrap();
      } else {
        await dispatch(createCandidature(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving candidature:', error);
    }
  };

  const handleEdit = (item: Candidature) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleView = (item: Candidature) => {
    setViewingItem(item);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?')) {
      try {
        await dispatch(deleteCandidature(id)).unwrap();
      } catch (error) {
        console.error('Error deleting candidature:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const customActions = (item: Candidature) => (
    <button
      onClick={() => handleView(item)}
      className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
      title="Voir détails"
    >
      <Eye className="h-4 w-4" />
    </button>
  );

  if (viewingItem) {
    const universite = universites.find((u: Universite) => String(u.id) === String(viewingItem.universite_id));
    const option = options.find((o: Option) => String(o.id) === String(viewingItem.offre_id));

    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Détails de la candidature
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations générales</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Université</dt>
                  <dd className="text-sm text-gray-900">{universite?.nom_fr}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Formation</dt>
                  <dd className="text-sm text-gray-900">{option?.branche?.nom_fr}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Statut</dt>
                  <dd className="text-sm text-gray-900">
                    <StatusBadge status={viewingItem.statut} type="candidature" />
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Date de création</dt>
                  <dd className="text-sm text-gray-900">
                    {viewingItem.created_at ? new Date(viewingItem.created_at).toLocaleDateString('fr-FR') : ''}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents soumis</h3>
              <ul className="space-y-2">
                {viewingItem.documents?.map((doc: string, index: number) => (
                  <li key={index} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {viewingItem.commentaire && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Commentaire</h3>
              <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-md">
                {viewingItem.commentaire}
              </p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={() => setViewingItem(null)}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Send className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Nouvelle'} candidature
          </h1>
        </div>
        
        <CrudForm
          schema={schema}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          initialData={editingItem ?? {}}
          fields={fields}
          isLoading={loading}
        />
      </div>
    );
  }

  const statsData = [
    { label: 'En attente', count: items.filter(i => i.statut === 'en_attente').length, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Acceptées', count: items.filter(i => i.statut === 'acceptee').length, color: 'bg-green-100 text-green-800' },
    { label: 'Refusées', count: items.filter(i => i.statut === 'refusee').length, color: 'bg-red-100 text-red-800' },
    { label: 'Total', count: items.length, color: 'bg-blue-100 text-blue-800' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Send className="h-6 w-6 mr-2" />
            Candidatures
          </h1>
          <p className="text-gray-600">Gérez vos candidatures universitaires</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle candidature
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <Send className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className={`text-lg font-bold ${stat.color.includes('yellow') ? 'text-yellow-600' : 
                  stat.color.includes('green') ? 'text-green-600' :
                  stat.color.includes('red') ? 'text-red-600' : 'text-blue-600'}`}>
                  {stat.count}
                </p>
              </div>
            </div>
          </div>
        ))}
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

export default CandidaturesList;