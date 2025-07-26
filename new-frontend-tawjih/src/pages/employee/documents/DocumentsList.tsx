// @ts-nocheck
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { FolderOpen, Eye, Check, X } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchDocuments, updateStatut } from '../../../store/slices/documentSlice';

const DocumentsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.document);

  useEffect(() => {
    dispatch(fetchDocuments());
  }, [dispatch]);

  const columns = [
    { key: 'nom', label: 'Nom du document', sortable: true },
    { key: 'type', label: 'Type', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'CV' ? 'bg-blue-100 text-blue-800' :
        value === 'Lettre de motivation' ? 'bg-purple-100 text-purple-800' :
        value === 'Relevé de notes' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    )},
    { key: 'taille', label: 'Taille' },
    { key: 'dateUpload', label: 'Date d\'upload', sortable: true, render: (value) => 
      new Date(value).toLocaleDateString('fr-FR')
    },
    { key: 'statut', label: 'Statut', render: (value) => (
      <StatusBadge status={value} type="document" />
    )}
  ];

  const handleView = (item) => {
    if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  const handleApprove = async (id) => {
    if (window.confirm('Approuver ce document ?')) {
      dispatch(updateStatut({ 
        id, 
        statut: 'Approuvé',
        commentaire: 'Document validé par l\'équipe'
      }));
    }
  };

  const handleReject = async (id) => {
    const commentaire = prompt('Raison du rejet (optionel):') || 'Document rejeté';
    if (commentaire !== null) {
      dispatch(updateStatut({ 
        id, 
        statut: 'Rejeté',
        commentaire
      }));
    }
  };

  const customActions = (item) => (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleView(item)}
        className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
        title="Voir le document"
      >
        <Eye className="h-4 w-4" />
      </button>
      {item.statut === 'En attente' && (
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
    { label: 'En attente', count: items.filter(d => d.statut === 'En attente').length, color: 'text-yellow-600' },
    { label: 'Approuvés', count: items.filter(d => d.statut === 'Approuvé').length, color: 'text-green-600' },
    { label: 'Rejetés', count: items.filter(d => d.statut === 'Rejeté').length, color: 'text-red-600' },
    { label: 'Total', count: items.length, color: 'text-blue-600' }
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
        data={items}
        columns={columns}
        searchable={true}
        filterable={true}
        customActions={customActions}
      />
    </div>
  );
};

export default DocumentsList;