import React from 'react';
import { Eye, Edit, Trash2, UserCheck, UserX, Award, Users } from 'lucide-react';
import { Button } from './Button';
import { EtudiantWithRelations } from '../../services/adminEtudiantApi';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';

interface EtudiantDataTableProps {
  data: EtudiantWithRelations[];
  loading: boolean;
  onEdit: (id: string) => void;
  onView: (id: string) => void;
  onDelete: (id: string) => void;
  onManageConseiller?: (id: string) => void;
}

const EtudiantDataTable: React.FC<EtudiantDataTableProps> = ({ 
  data, 
  loading, 
  onEdit, 
  onView, 
  onDelete,
  onManageConseiller
}) => {
  // Fonction pour déterminer le statut de l'inscription
  const getInscriptionStatus = (etudiant: EtudiantWithRelations) => {
    const hasPersonalInfo = !!(etudiant.nom && etudiant.prenom && etudiant.cin && etudiant.email);
    const hasParentInfo = etudiant.parentmps && etudiant.parentmps.length > 0;
    const hasTuteurInfo = !!etudiant.tuteur;
    const hasBaccalaureatInfo = etudiant.baccalaureats && etudiant.baccalaureats.length > 0;
    
    if (hasPersonalInfo && hasParentInfo && hasTuteurInfo && hasBaccalaureatInfo) {
      return 'complet';
    } else if (hasPersonalInfo) {
      return 'en_cours';
    } else {
      return 'incomplet';
    }
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  // Fonction pour obtenir la classe CSS du statut
  const getStatusClassName = (status: string) => {
    switch (status) {
      case 'complet':
        return 'px-2 py-1 rounded text-xs bg-green-100 text-green-800';
      case 'en_cours':
        return 'px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-800';
      case 'incomplet':
        return 'px-2 py-1 rounded text-xs bg-red-100 text-red-800';
      default:
        return 'px-2 py-1 rounded text-xs bg-gray-100 text-gray-800';
    }
  };

  // Fonction pour obtenir le texte du statut
  const getStatusText = (status: string) => {
    switch (status) {
      case 'complet':
        return 'Complet';
      case 'en_cours':
        return 'En cours';
      case 'incomplet':
        return 'Incomplet';
      default:
        return 'Inconnu';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="ml-2">Chargement des données...</span>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">Aucun étudiant trouvé</p>
        <p className="text-sm text-gray-400">
          Essayez de modifier vos critères de recherche ou d'ajouter un nouvel étudiant
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>CIN</TableHead>
            <TableHead>CNE</TableHead>
            <TableHead>Nom complet</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Téléphone</TableHead>
            <TableHead>Ville</TableHead>
            <TableHead>Genre</TableHead>
            <TableHead>Conseiller</TableHead>
            <TableHead>Statut dossier</TableHead>
            <TableHead>Date création</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((etudiant) => {
            const status = getInscriptionStatus(etudiant);
            
            return (
              <TableRow key={etudiant.id} className="hover:bg-gray-50">
                <TableCell className="font-medium">
                  {etudiant.cin || '-'}
                </TableCell>
                <TableCell>
                  {etudiant.cne || '-'}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {etudiant.nom} {etudiant.prenom}
                    </span>
                    <span className="text-sm text-gray-500">
                      {etudiant.nom_ar} {etudiant.prenom_ar}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{etudiant.email || '-'}</span>
                    {etudiant.email_aca && (
                      <span className="text-xs text-gray-500">
                        {etudiant.email_aca}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{etudiant.tel || '-'}</span>
                    {etudiant.tel_fixe && (
                      <span className="text-xs text-gray-500">
                        Fixe: {etudiant.tel_fixe}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{etudiant.ville_fr || '-'}</span>
                    {etudiant.ville_ar && (
                      <span className="text-xs text-gray-500">
                        {etudiant.ville_ar}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs capitalize ${
                    etudiant.genre === 'masculin' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-pink-100 text-pink-800'
                  }`}>
                    {etudiant.genre}
                  </span>
                </TableCell>
                <TableCell>
                  {etudiant.conseiller_id ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <UserCheck size={14} />
                      <span className="text-xs">Assigné</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-gray-400">
                      <UserX size={14} />
                      <span className="text-xs">Non assigné</span>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <span className={getStatusClassName(status)}>
                    {getStatusText(status)}
                  </span>
                </TableCell>
                <TableCell>
                  {formatDate(etudiant.date_creation || etudiant.created_at || '')}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView(etudiant.id)}
                      title="Voir le détail"
                      className="h-8 w-8 p-0"
                    >
                      <Eye size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(etudiant.id)}
                      title="Modifier"
                      className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Edit size={14} />
                    </Button>
                    {onManageConseiller && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onManageConseiller(etudiant.id)}
                        title="Gérer le conseiller"
                        className="h-8 w-8 p-0 hover:bg-purple-50 hover:text-purple-600"
                      >
                        <Users size={14} />
                      </Button>
                    )}
                    {etudiant.baccalaureats && etudiant.baccalaureats.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Voir les diplômes"
                        className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600"
                      >
                        <Award size={14} />
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Supprimer"
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer l'étudiant{' '}
                            <strong>{etudiant.nom} {etudiant.prenom}</strong> ?{' '}
                            Cette action est irréversible et supprimera toutes les données 
                            associées (parents, tuteur, baccalauréat, etc.).
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>
                            Annuler
                          </AlertDialogCancel>
                          <AlertDialogAction 
                            className="bg-red-500 hover:bg-red-700"
                            onClick={() => onDelete(etudiant.id)}
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      
      {/* Résumé en bas de tableau */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="font-medium">Total: </span>
            <span>{data.length} étudiant(s)</span>
          </div>
          <div>
            <span className="font-medium">Complets: </span>
            <span className="text-green-600">
              {data.filter(e => getInscriptionStatus(e) === 'complet').length}
            </span>
          </div>
          <div>
            <span className="font-medium">En cours: </span>
            <span className="text-yellow-600">
              {data.filter(e => getInscriptionStatus(e) === 'en_cours').length}
            </span>
          </div>
          <div>
            <span className="font-medium">Incomplets: </span>
            <span className="text-red-600">
              {data.filter(e => getInscriptionStatus(e) === 'incomplet').length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtudiantDataTable;
