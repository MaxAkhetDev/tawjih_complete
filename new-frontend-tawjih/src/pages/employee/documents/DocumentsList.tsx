import React, { useState, useEffect } from 'react';
import { 
  FolderOpen, 
  Check, 
  X, 
  Search, 
  Download,
  RefreshCw,
  FileText,
  Users,
  Calendar
} from 'lucide-react';
import { documentApi } from '../../../services/documentApi';
import { Button } from '../../../components/ui/Button';
import { getFileUrl } from '../../../utils/fileUtils';

// Types pour les documents groupés par étudiant
interface DocumentsByStudent {
  etudiant: {
    id: string;
    nom: string;
    prenom: string;
    email: string;
    tel: string;
  };
  fichiers_count: number;
  fichiers: DocumentData[];
}

interface DocumentData {
  id: string;
  nom: string;
  url: string;
  type?: string;
  categorie?: string;
  baccalaureat_id: string;
  etudiant_id?: string;
  status?: 'validated' | 'rejected' | 'pending' | '' | null;
  validated_by?: number;
  validated_at?: string;
  validation_comment?: string;
  created_at?: string;
  updated_at?: string;
}

const DocumentsList: React.FC = () => {
  const [documentsByStudent, setDocumentsByStudent] = useState<DocumentsByStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement des documents groupés par étudiant...');
      const response = await documentApi.fetchAllByStudents();
      console.log('📥 Documents reçus:', response);
      
      setDocumentsByStudent((response as any).data || []);
    } catch (error: any) {
      console.error('❌ Erreur lors du chargement des documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateDocumentStatus = async (documentId: string, newStatus: 'validated' | 'rejected') => {
    // Trouver le document actuel pour connaître son statut
    const currentDoc = documentsByStudent
      .flatMap(group => group.fichiers)
      .find(doc => doc.id === documentId);
    
    const currentStatus = currentDoc?.status;
    const isChangingFromValidated = currentStatus === 'validated';
    const isChangingFromRejected = currentStatus === 'rejected';
    
    // Messages contextuels selon l'action
    let confirmMessage = '';
    if (newStatus === 'validated') {
      if (isChangingFromRejected) {
        confirmMessage = 'Ce document était rejeté. Confirmer la validation ?';
      } else if (isChangingFromValidated) {
        confirmMessage = 'Ce document est déjà validé. Confirmer à nouveau ?';
      } else {
        confirmMessage = 'Valider ce document ?';
      }
    } else {
      if (isChangingFromValidated) {
        confirmMessage = 'Ce document était validé. Confirmer le rejet ?';
      } else if (isChangingFromRejected) {
        confirmMessage = 'Ce document est déjà rejeté. Confirmer à nouveau ?';
      } else {
        confirmMessage = 'Rejeter ce document ?';
      }
    }

    const validation_comment = newStatus === 'rejected' 
      ? prompt('Raison du rejet (optionnel):') || 'Document rejeté'
      : isChangingFromRejected 
        ? 'Document validé après correction'
        : 'Document validé par l\'équipe';

    if (newStatus === 'rejected' && validation_comment === null) {
      return; // L'utilisateur a annulé
    }

    if (!confirm(confirmMessage)) {
      return;
    }

    try {
      setUpdating(documentId);
      await documentApi.validate(documentId, {
        status: newStatus,
        validated_by: 1, // TODO: utiliser l'ID du user connecté
        validation_comment
      });
      await loadDocuments();
    } catch (error: any) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      alert('Erreur lors de la mise à jour du statut');
    } finally {
      setUpdating(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'validated':
        return <Check className="h-4 w-4" />;
      case 'rejected':
        return <X className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'validated':
        return 'Validé';
      case 'rejected':
        return 'Rejeté';
      default:
        return 'En attente';
    }
  };

  const downloadDocument = (doc: DocumentData) => {
    if (!doc.url) return;
    
    const fullUrl = getFileUrl(doc.url);
    if (!fullUrl) return;
    
    // Créer un élément de lien pour le téléchargement
    const link = document.createElement('a');
    link.href = fullUrl;
    link.download = doc.nom || 'document'; // Utiliser le nom du document ou un nom par défaut
    link.target = '_blank';
    
    // Ajouter temporairement au DOM, cliquer, puis supprimer
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToCSV = () => {
    const csvData: string[][] = [];
    
    // En-têtes
    csvData.push([
      'Nom Étudiant',
      'Téléphone',
      'Email', 
      'Nom Document',
      'Statut',
      'Commentaire',
      'Date Validation'
    ]);

    // Données
    documentsByStudent.forEach(studentData => {
      studentData.fichiers?.forEach(document => {
        csvData.push([
          `${studentData.etudiant.prenom} ${studentData.etudiant.nom}`,
          studentData.etudiant.tel || '',
          studentData.etudiant.email || '',
          document.nom || '',
          getStatusLabel(document.status || ''),
          document.validation_comment || '',
          document.validated_at ? new Date(document.validated_at).toLocaleDateString('fr-FR') : ''
        ]);
      });
    });

    const csvContent = csvData
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `documents_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // Filtrage des données
  const filteredData = documentsByStudent.filter(studentData => {
    const studentMatch = searchTerm === '' || 
      studentData.etudiant.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      studentData.etudiant.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      studentData.etudiant.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const hasMatchingDocuments = statusFilter === 'all' || 
      studentData.fichiers?.some(d => {
        const docStatus = d.status || 'pending';
        return statusFilter === 'pending' ? (docStatus === 'pending' || !docStatus || docStatus === null) : docStatus === statusFilter;
      });

    return studentMatch && hasMatchingDocuments;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          <p className="text-gray-600">Chargement des documents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between text-white">
            <div>
              <h1 className="text-3xl font-bold">Gestion des Documents</h1>
              <p className="text-orange-100 mt-1">Validation des documents étudiants</p>
            </div>
            <FolderOpen className="h-12 w-12 text-orange-200" />
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Étudiants</p>
                <p className="text-2xl font-semibold text-gray-900">{documentsByStudent.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Documents</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {documentsByStudent.reduce((total, student) => total + (student.fichiers?.length || 0), 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Check className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Validés</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {documentsByStudent.reduce((total, student) => 
                    total + (student.fichiers?.filter(d => d.status === 'validated').length || 0), 0
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {documentsByStudent.reduce((total, student) => 
                    total + (student.fichiers?.filter(d => !d.status || d.status === 'pending' || !d.status || d.status === null).length || 0), 0
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'outils */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Recherche */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, prénom ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* Filtre statut */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="validated">Validé</option>
                <option value="rejected">Rejeté</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={loadDocuments}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Actualiser</span>
              </Button>
              
              <Button
                onClick={exportToCSV}
                className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Exporter</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Liste des documents groupés */}
        <div className="space-y-6">
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun document trouvé</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Aucun document ne correspond à vos critères de recherche.' 
                  : 'Aucun document n\'a été soumis pour le moment.'
                }
              </p>
            </div>
          ) : (
            filteredData.map((studentData) => {
              const filteredDocuments = statusFilter === 'all' 
                ? studentData.fichiers 
                : studentData.fichiers?.filter(d => {
                    const docStatus = d.status || 'pending';
                    return statusFilter === 'pending' ? (docStatus === 'pending' || !docStatus || docStatus === null) : docStatus === statusFilter;
                  });

              if (!filteredDocuments || filteredDocuments.length === 0) return null;

              return (
                <div key={studentData.etudiant.id} className="bg-white rounded-lg shadow overflow-hidden">
                  {/* En-tête étudiant */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-orange-100 rounded-full p-2">
                          <Users className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {studentData.etudiant.prenom} {studentData.etudiant.nom}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>Tél: {studentData.etudiant.tel}</span>
                            <span>•</span>
                            <span>{studentData.etudiant.email}</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                        {studentData.fichiers_count} document{studentData.fichiers_count > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>

                  {/* Liste des documents */}
                  <div className="divide-y">
                    {filteredDocuments.map((document) => (
                      <div key={document.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                            {/* Nom du document */}
                            <div className="flex items-center gap-3">
                              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-full">
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">
                                  {document.nom || 'Document sans nom'}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {document.created_at 
                                    ? new Date(document.created_at).toLocaleDateString('fr-FR')
                                    : 'Date inconnue'
                                  }
                                </p>
                              </div>
                            </div>

                            {/* Type/Catégorie */}
                            <div className="flex items-center gap-2">
                              <div>
                                <p className="font-medium text-gray-900">Document</p>
                                <p className="text-sm text-gray-600">Fichier étudiant</p>
                              </div>
                            </div>

                            {/* Lien */}
                            <div className="flex items-center gap-2">
                              <div>
                                <p className="font-medium text-gray-900">
                                  {document.url ? 'Fichier disponible' : 'Aucun fichier'}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {document.validation_comment || 'Aucun commentaire'}
                                </p>
                              </div>
                            </div>

                            {/* Statut */}
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(document.status || '')}`}>
                                {getStatusIcon(document.status || '')}
                                {getStatusLabel(document.status || '')}
                              </span>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 ml-4">
                            {document.url && (
                              <Button
                                onClick={() => downloadDocument(document)}
                                variant="outline"
                                size="sm"
                                className="p-2"
                                title="Télécharger le document"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            )}

                            {/* Permettre de valider/rejeter à tout moment */}
                            <Button
                              onClick={() => updateDocumentStatus(document.id, 'validated')}
                              disabled={updating === document.id}
                              className={`${
                                document.status === 'validated' 
                                  ? 'bg-green-700 hover:bg-green-800' 
                                  : 'bg-green-600 hover:bg-green-700'
                              } text-white p-2`}
                              size="sm"
                              title={
                                document.status === 'validated' 
                                  ? 'Document déjà validé - Confirmer la validation' 
                                  : 'Valider le document'
                              }
                            >
                              <Check className="h-4 w-4" />
                            </Button>

                            <Button
                              onClick={() => updateDocumentStatus(document.id, 'rejected')}
                              disabled={updating === document.id}
                              className={`${
                                document.status === 'rejected' 
                                  ? 'bg-red-700 hover:bg-red-800' 
                                  : 'bg-red-600 hover:bg-red-700'
                              } text-white p-2`}
                              size="sm"
                              title={
                                document.status === 'rejected' 
                                  ? 'Document déjà rejeté - Confirmer le rejet' 
                                  : 'Rejeter le document'
                              }
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentsList;
