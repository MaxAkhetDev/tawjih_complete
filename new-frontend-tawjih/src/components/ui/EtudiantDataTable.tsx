import React, { useEffect, useState } from 'react';
import { Eye, Edit, Trash2, UserCheck, UserX, Award, Users } from 'lucide-react';
import { Button } from './Button';
import { EtudiantWithRelations } from '../../services/adminEtudiantApi';
import { etudiantApi, ProfileCompletionData } from '../../services/etudiantApi';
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
  onDelete?: (id: string) => void; // Optionnel pour les employés
  onManageConseiller?: (id: string) => void;
}

// Interface pour stocker les données de complétude
interface CompletionCache {
  [etudiantId: string]: ProfileCompletionData;
}

const EtudiantDataTable: React.FC<EtudiantDataTableProps> = ({ 
  data, 
  loading, 
  onEdit, 
  onView, 
  onDelete,
  onManageConseiller
}) => {
  // État pour stocker les données de complétude de tous les étudiants
  const [completionData, setCompletionData] = useState<CompletionCache>({});
  const [completionLoading, setCompletionLoading] = useState(false);

  // Charger les données de complétude pour tous les étudiants
  useEffect(() => {
    if (data.length > 0) {
      loadCompletionData();
    }
  }, [data]);

  const loadCompletionData = async () => {
    setCompletionLoading(true);
    const cache: CompletionCache = {};
    
    try {
      // Charger les données de complétude pour chaque étudiant
      await Promise.all(
        data.map(async (etudiant) => {
          if (etudiant.id) {
            try {
              console.log(`Chargement complétude pour étudiant ${etudiant.id}: ${etudiant.prenom} ${etudiant.nom}`);
              console.log(`🆔 ID utilisé pour l'API: ${etudiant.id} (type: ${typeof etudiant.id})`);
              const response = await etudiantApi.getProfileCompletion(etudiant.id.toString());
              console.log(`Réponse API complète pour étudiant ${etudiant.id}:`, JSON.stringify(response, null, 2));
              
              // Vérifier si la réponse contient des données de completion (logique simplifiée comme dans useProfileCompletion)
              if (response.status) {
                console.log(`✅ API SUCCESS - Étudiant ${etudiant.id}: ${response.data.completion_percentage}%`);
                cache[etudiant.id] = response.data;
              } else {
                console.warn(`❌ API NO DATA - Étudiant ${etudiant.id}, status: ${response.status}, message: ${response.message}`);
                const fallbackPercentage = getOldInscriptionPercentage(etudiant);
                console.log(`Fallback étudiant ${etudiant.id}: ${fallbackPercentage}%`);
                cache[etudiant.id] = {
                  etudiant_id: parseInt(etudiant.id.toString()),
                  etudiant_name: `${etudiant.prenom} ${etudiant.nom}`,
                  etudiant_name_ar: `${etudiant.prenom_ar || ''} ${etudiant.nom_ar || ''}`,
                  completion_percentage: fallbackPercentage,
                  is_complete: fallbackPercentage >= 80,
                  missing_sections: [],
                  completed_sections: 0,
                  total_sections: 4,
                  sections: {
                    personal_info: { completed: false },
                    parents: { completed: false },
                    tuteur: { completed: false },
                    baccalaureat: { completed: false }
                  }
                };
              }
            } catch (error) {
              console.error(`❌ API ERROR - Étudiant ${etudiant.id}:`, error);
              // Fallback vers l'ancien système en cas d'erreur
              const fallbackPercentage = getOldInscriptionPercentage(etudiant);
              console.log(`Fallback après erreur étudiant ${etudiant.id}: ${fallbackPercentage}%`);
              cache[etudiant.id] = {
                etudiant_id: parseInt(etudiant.id.toString()),
                etudiant_name: `${etudiant.prenom} ${etudiant.nom}`,
                etudiant_name_ar: `${etudiant.prenom_ar || ''} ${etudiant.nom_ar || ''}`,
                completion_percentage: fallbackPercentage,
                is_complete: fallbackPercentage >= 80,
                missing_sections: [],
                completed_sections: 0,
                total_sections: 4,
                sections: {
                  personal_info: { completed: false },
                  parents: { completed: false },
                  tuteur: { completed: false },
                  baccalaureat: { completed: false }
                }
              };
            }
          }
        })
      );
      
      console.log('🔄 Cache de complétude final:', cache);
      console.log('📈 Détail des pourcentages:', Object.entries(cache).map(([id, data]) => ({
        etudiantId: id,
        percentage: data.completion_percentage,
        name: data.etudiant_name
      })));
      setCompletionData(cache);
    } catch (error) {
      console.error('Erreur lors du chargement des données de complétude:', error);
    } finally {
      setCompletionLoading(false);
    }
  };

  // Fallback vers l'ancien système si l'API échoue
  const getOldInscriptionPercentage = (etudiant: EtudiantWithRelations): number => {
    const hasPersonalInfo = !!(etudiant.nom && etudiant.prenom && etudiant.cin && etudiant.email);
    const hasParentInfo = etudiant.parentmps && etudiant.parentmps.length > 0;
    const hasTuteurInfo = !!etudiant.tuteur;
    const hasBaccalaureatInfo = etudiant.baccalaureats && etudiant.baccalaureats.length > 0;
    
    console.log(`Analyse étudiant ${etudiant.id} (${etudiant.prenom} ${etudiant.nom}):`);
    console.log(`- Info perso: ${hasPersonalInfo} (nom: ${!!etudiant.nom}, prenom: ${!!etudiant.prenom}, cin: ${!!etudiant.cin}, email: ${!!etudiant.email})`);
    console.log(`- Parents: ${hasParentInfo} (count: ${etudiant.parentmps?.length || 0})`);
    console.log(`- Tuteur: ${hasTuteurInfo}`, etudiant.tuteur);
    console.log(`- Baccalaureat: ${hasBaccalaureatInfo} (count: ${etudiant.baccalaureats?.length || 0})`);
    
    let completed = 0;
    if (hasPersonalInfo) completed += 25;
    if (hasParentInfo) completed += 25;
    if (hasTuteurInfo) completed += 25;
    if (hasBaccalaureatInfo) completed += 25;
    
    console.log(`- Total calculé: ${completed}%`);
    return completed;
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  // Composant pour afficher la barre de progression de complétude
  const CompletionProgress: React.FC<{ etudiantId: string }> = ({ etudiantId }) => {
    const data = completionData[etudiantId];
    
    console.log(`🎯 CompletionProgress pour étudiant ${etudiantId}:`, {
      dataExists: !!data,
      completionLoading,
      percentage: data?.completion_percentage,
      fullData: data
    });
    
    if (completionLoading || !data) {
      return (
        <div className="flex items-center space-x-2">
          <div className="w-16 h-2 bg-gray-200 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">...</span>
        </div>
      );
    }

    const percentage = data.completion_percentage;
    console.log(`📊 Affichage du pourcentage pour étudiant ${etudiantId}: ${percentage}%`);
    
    const getColor = () => {
      if (percentage >= 80) return 'bg-green-500';
      if (percentage >= 50) return 'bg-yellow-500';
      return 'bg-red-500';
    };

    const getTextColor = () => {
      if (percentage >= 80) return 'text-green-700';
      if (percentage >= 50) return 'text-yellow-700';
      return 'text-red-700';
    };

    return (
      <div className="flex items-center space-x-2">
        <div className="w-16 bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${getColor()}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className={`text-xs font-medium ${getTextColor()}`}>
          {percentage}%
        </span>
      </div>
    );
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
                  <CompletionProgress etudiantId={etudiant.id.toString()} />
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
                    {onDelete && (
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
                    )}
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
            <span className="font-medium">Complets (≥80%): </span>
            <span className="text-green-600">
              {data.filter(e => {
                const completion = completionData[e.id.toString()];
                return completion && completion.completion_percentage >= 80;
              }).length}
            </span>
          </div>
          <div>
            <span className="font-medium">Partiels (50-79%): </span>
            <span className="text-yellow-600">
              {data.filter(e => {
                const completion = completionData[e.id.toString()];
                return completion && completion.completion_percentage >= 50 && completion.completion_percentage < 80;
              }).length}
            </span>
          </div>
          <div>
            <span className="font-medium">Incomplets (&lt;50%): </span>
            <span className="text-red-600">
              {data.filter(e => {
                const completion = completionData[e.id.toString()];
                return completion && completion.completion_percentage < 50;
              }).length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtudiantDataTable;
