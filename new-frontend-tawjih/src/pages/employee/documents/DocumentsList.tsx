
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../store/store';
import { RootState } from '../../../store/hooks.ts';
import { FolderOpen, Eye, Check, X } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchDocumentsByConseiller, updateStatut } from '../../../store/slices/documentSlice';
import { DocumentData } from '../../../store/slices/documentSlice';

const DocumentsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { conseillerDocuments, loading } = useSelector((state: RootState) => state.document);
  const { user } = useSelector((state: RootState) => state.auth);
  const documents = user?.id ? (conseillerDocuments[user.id] || []) : [];

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchDocumentsByConseiller(user.id));
    }
  }, [dispatch, user]);
 

  const columns: import('../../../components/ui/DataTable').DataTableColumn<DocumentData>[] = [
    { key: 'nom', label: 'Nom du fichier', sortable: true },
    { key: 'url', label: 'Lien', render: (value: string | number | null | undefined, row) => {
      if (typeof value === 'string' && value) {
        return <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Ouvrir</a>;
      }
      return '';
    } },
    { key: 'status', label: 'Statut', render: (value: string | number | null | undefined, row) => (
      <StatusBadge status={value === 'validated' ? 'Approuvé' : value === 'rejected' ? 'Rejeté' : 'En attente'} type="document" />
    ) },
    { key: 'validation_comment', label: 'Commentaire', render: (value: string | number | null | undefined) => (typeof value === 'string' ? value : '') },
  ];

  const handleView = (item: any) => {
    if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  const handleApprove = async (id: string) => {
    if (!user?.id) return;
    if (window.confirm('Approuver ce document ?')) {
      dispatch(updateStatut({
        id,
        status: 'validated',
        validated_by: user.id,
        validation_comment: 'Document validé par l\'équipe'
      }));
    }
  };

  const handleReject = async (id: string) => {
    if (!user?.id) return;
    const validation_comment = prompt('Raison du rejet (optionel):') || 'Document rejeté';
    if (validation_comment !== null) {
      dispatch(updateStatut({
        id,
        status: 'rejected',
        validated_by: user.id,
        validation_comment
      }));
    }
  };

  const customActions = (item: DocumentData) => (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleView(item)}
        className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
        title="Voir le fichier"
      >
        <Eye className="h-4 w-4" />
      </button>
      {(!item.status || item.status === null || item.status === 'pending') && (
        <>
          <button
            onClick={() => handleApprove(item.id)}
            className="p-1 text-green-600 hover:text-green-800 transition-colors"
            title="Approuver"
          >
            <Check className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleReject(item.id)}
            className="p-1 text-red-600 hover:text-red-800 transition-colors"
            title="Rejeter"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );

  const statsData = [
    { label: 'En attente', count: documents.filter(d => !d.status || d.status === 'pending').length, color: 'text-yellow-600' },
    { label: 'Approuvés', count: documents.filter(d => d.status === 'validated').length, color: 'text-green-600' },
    { label: 'Rejetés', count: documents.filter(d => d.status === 'rejected').length, color: 'text-red-600' },
    { label: 'Total', count: documents.length, color: 'text-blue-600' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <FolderOpen className="h-6 w-6 mr-2" />
            Documents à réviser
          </h1>
          <p className="text-gray-600">Examinez et validez les documents des étudiants</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <FolderOpen className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className={`text-lg font-bold ${stat.color}`}>
                  {stat.count}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <DataTable
        data={documents}
        columns={columns}
        searchable={true}
        filterable={true}
        customActions={customActions}
      />
    </div>
  );
};

export default DocumentsList;