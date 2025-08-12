// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Upload, FolderOpen, Download, Eye } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import FileUploader from '../../../components/ui/FileUploader.tsx';
import { fetchDocuments, uploadDocument, deleteDocument } from '../../../store/slices/documentSlice.ts';

const DocumentsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.document);
  const [showUploader, setShowUploader] = useState(false);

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

  const handleFileSelect = async (file) => {
    if (file) {
      const documentData = {
        nom: file.name,
        type: getFileType(file.name),
        taille: formatFileSize(file.size),
        url: URL.createObjectURL(file)
      };

      try {
        await dispatch(uploadDocument(documentData)).unwrap();
        setShowUploader(false);
      } catch (error) {
        console.error('Error uploading document:', error);
      }
    }
  };

  const getFileType = (filename) => {
    const name = filename.toLowerCase();
    if (name.includes('cv')) return 'CV';
    if (name.includes('lettre') || name.includes('motivation')) return 'Lettre de motivation';
    if (name.includes('releve') || name.includes('notes')) return 'Relevé de notes';
    if (name.includes('certificat')) return 'Certificat';
    return 'Autre';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleView = (item) => {
    if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  const handleDownload = (item) => {
    if (item.url) {
      const link = document.createElement('a');
      link.href = item.url;
      link.download = item.nom;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
      try {
        await dispatch(deleteDocument(id)).unwrap();
      } catch (error) {
        console.error('Error deleting document:', error);
      }
    }
  };

  const customActions = (item) => (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleView(item)}
        className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
        title="Voir"
      >
        <Eye className="h-4 w-4" />
      </button>
      <button
        onClick={() => handleDownload(item)}
        className="p-1 text-green-600 hover:text-green-800 transition-colors"
        title="Télécharger"
      >
        <Download className="h-4 w-4" />
      </button>
    </div>
  );

  if (showUploader) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Upload className="h-6 w-6 mr-2" />
            Télécharger un document
          </h1>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <FileUploader
            onFileSelect={handleFileSelect}
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            maxSize={5 * 1024 * 1024} // 5MB
          />
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setShowUploader(false)}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <FolderOpen className="h-6 w-6 mr-2" />
            Documents
          </h1>
          <p className="text-gray-600">Gérez vos documents et pièces jointes</p>
        </div>
        <button
          onClick={() => setShowUploader(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Upload className="h-4 w-4 mr-2" />
          Télécharger un document
        </button>
      </div>

      {/* Statistics */}
      {items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {['Approuvé', 'En attente', 'Rejeté'].map((status) => {
            const count = items.filter(item => item.statut === status).length;
            return (
              <div key={status} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center">
                  <FolderOpen className="h-5 w-5 text-gray-400 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">{status}</p>
                    <p className="text-lg font-bold text-gray-900">{count}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <FolderOpen className="h-5 w-5 text-primary mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-lg font-bold text-gray-900">{items.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <DataTable
        data={items}
        columns={columns}
        onDelete={handleDelete}
        searchable={true}
        filterable={true}
        customActions={customActions}
      />
    </div>
  );
};

export default DocumentsList;