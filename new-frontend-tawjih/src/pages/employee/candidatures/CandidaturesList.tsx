import { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Send, Eye, Check, X } from 'lucide-react';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchCandidatures, updateStatut } from '../../../store/slices/candidatureSlice';
import { getEtudiants } from '../../../store/slices/etudiantSlice';
import { fetchUniversites } from '../../../store/slices/universiteSlice';
import { fetchOptions } from '../../../store/slices/optionSlice';

type Candidature = {
  id: string;
  etudiantId: string;
  universiteId: string;
  optionId: string;
  statut: string;
  dateCreation: string;
  commentaire?: string;
};

const CandidaturesList = () => {
  // const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const { items: candidatures } = useSelector((state: any) => state.candidature);
  const { items: etudiants } = useSelector((state: any) => state.etudiant);
  const { items: universites } = useSelector((state: any) => state.universite);
  const { items: options } = useSelector((state: any) => state.option);
  const [viewingItem, setViewingItem] = useState<Candidature | null>(null);

  useEffect(() => {
    dispatch(fetchCandidatures());
    dispatch(getEtudiants());
    dispatch(fetchUniversites());
    dispatch(fetchOptions({}));
  }, [dispatch]);

  const columns: DataTableColumn<Candidature>[] = [
    {
      key: 'etudiantId',
      label: 'Étudiant',
      sortable: true,
      render: (value) => {
        const etudiant = etudiants.find((e: any) => e.id === value);
        return etudiant ? `${etudiant.prenom} ${etudiant.nom}` : 'N/A';
      },
    },
    {
      key: 'universiteId',
      label: 'Université',
      sortable: true,
      render: (value) => {
        const universite = universites.find((u: any) => u.id === value);
        return universite ? universite.nom : 'N/A';
      },
    },
    {
      key: 'optionId',
      label: 'Option',
      sortable: true,
      render: (value) => {
        const option = options.find((o: any) => o.id === value);
        return option ? option.nom : 'N/A';
      },
    },
    {
      key: 'statut',
      label: 'Statut',
      render: (value) => <StatusBadge status={value} type="candidature" />,
    },
    {
      key: 'dateCreation',
      label: 'Date de création',
      sortable: true,
      render: (value) => value ? new Date(value as string).toLocaleDateString('fr-FR') : '',
    },
    {
      key: 'actions' as keyof Candidature,
      label: 'Actions',
      render: (_: any, item: Candidature) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleView(item)}
            className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
            title="Voir détails"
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
      ),
    },
  ];

  const handleView = (item: Candidature) => {
    setViewingItem(item);
  };

   const handleApprove = async (id: string) => {
     if (window.confirm('Approuver cette candidature ?')) {
       await dispatch(updateStatut({ id, statut: 'Acceptée' }) as any);
     }
   };

   const handleReject = async (id: string) => {
     if (window.confirm('Rejeter cette candidature ?')) {
       await dispatch(updateStatut({ id, statut: 'Refusée' }) as any);
     }
   };

  if (viewingItem) {
    const etudiant = etudiants.find((e: any) => e.id === viewingItem.etudiantId);
    const universite = universites.find((u: any) => u.id === viewingItem.universiteId);
    const option = options.find((o: any) => o.id === viewingItem.optionId);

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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de l'étudiant</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nom complet</dt>
                  <dd className="text-sm text-gray-900">{etudiant ? `${etudiant.prenom} ${etudiant.nom}` : 'N/A'}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="text-sm text-gray-900">{etudiant?.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Téléphone</dt>
                  <dd className="text-sm text-gray-900">{etudiant?.telephone}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Candidature</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Université</dt>
                  <dd className="text-sm text-gray-900">{universite?.nom}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Formation</dt>
                  <dd className="text-sm text-gray-900">{option?.nom}</dd>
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
                    {new Date(viewingItem.dateCreation).toLocaleDateString('fr-FR')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {viewingItem.commentaire && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Commentaire de l'étudiant</h3>
              <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-md">
                {viewingItem.commentaire}
              </p>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => setViewingItem(null)}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Retour
            </button>
            
            {viewingItem.statut === 'En attente' && (
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    handleReject(viewingItem.id);
                    setViewingItem(null);
                  }}
                  className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
                >
                  Rejeter
                </button>
                <button
                  onClick={() => {
                    handleApprove(viewingItem.id);
                    setViewingItem(null);
                  }}
                  className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors"
                >
                  Approuver
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const statsData = [
    { label: 'En attente', count: candidatures.filter((c: any) => c.statut === 'En attente').length, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Acceptées', count: candidatures.filter((c: any) => c.statut === 'Acceptée').length, color: 'bg-green-100 text-green-800' },
    { label: 'Refusées', count: candidatures.filter((c: any) => c.statut === 'Refusée').length, color: 'bg-red-100 text-red-800' },
    { label: 'Total', count: candidatures.length, color: 'bg-blue-100 text-blue-800' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Send className="h-6 w-6 mr-2" />
            Candidatures à traiter
          </h1>
          <p className="text-gray-600">Examinez et validez les candidatures des étudiants</p>
        </div>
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

      <DataTable<Candidature>
        data={candidatures}
        columns={columns}
        searchable={true}
        filterable={true}
      />
    </div>
  );
};

export default CandidaturesList;