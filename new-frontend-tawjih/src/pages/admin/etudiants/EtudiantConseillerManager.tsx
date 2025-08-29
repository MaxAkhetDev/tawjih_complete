import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { ConseillerInfo } from '../../../components/ui/ConseillerInfo';
import { AssignConseiller } from '../../../components/ui/AssignConseiller';
import { adminEtudiantCrudApi } from '../../../services/adminEtudiantCrudApi';
import { EtudiantWithRelations, adminEtudiantApi } from '../../../services/adminEtudiantApi';
import { Conseiller } from '../../../services/conseillerApi';

export const EtudiantConseillerManager: React.FC = () => {
  const { etudiantId } = useParams<{ etudiantId: string }>();
  const navigate = useNavigate();
  
  const [etudiant, setEtudiant] = useState<EtudiantWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'view' | 'assign'>('view');

  useEffect(() => {
    const loadEtudiant = async () => {
      if (!etudiantId) return;
      
      setLoading(true);
      try {
        const data = await adminEtudiantApi.fetchById(etudiantId);
        setEtudiant(data);
      } catch (err: any) {
        setError('Erreur lors du chargement de l\'étudiant');
        console.error('Erreur chargement étudiant:', err);
      } finally {
        setLoading(false);
      }
    };

    loadEtudiant();
  }, [etudiantId]);

  const handleConseillerUpdated = (conseiller: Conseiller | null) => {
    // Mettre à jour l'étudiant avec le nouveau conseiller
    if (etudiant) {
      setEtudiant({
        ...etudiant,
        conseiller: conseiller
      });
    }
    setMode('view');
  };

  const handleBackToList = () => {
    navigate('/admin/etudiants');
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">
          <p>Chargement des informations de l'étudiant...</p>
        </div>
      </div>
    );
  }

  if (error || !etudiant) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error || 'Étudiant non trouvé'}
        </div>
        <Button 
          onClick={handleBackToList}
          className="mt-4 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
        >
          Retour à la liste
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Gestion du Conseiller
              </h1>
              <p className="text-gray-600 mt-1">
                Étudiant: {etudiant.prenom} {etudiant.nom}
              </p>
            </div>
            <Button
              onClick={handleBackToList}
              variant="outline"
              className="border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Retour à la liste
            </Button>
          </div>
        </div>

        {/* Informations de l'étudiant */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Informations de l'Étudiant
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Nom complet</p>
              <p className="text-gray-900">{etudiant.prenom} {etudiant.nom}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="text-gray-900">{etudiant.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Téléphone</p>
              <p className="text-gray-900">{etudiant.tel || 'Non renseigné'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Genre</p>
              <p className="text-gray-900">{etudiant.genre || 'Non renseigné'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Ville</p>
              <p className="text-gray-900">{etudiant.ville_fr || 'Non renseignée'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">CNE</p>
              <p className="text-gray-900">{etudiant.cne || 'Non renseigné'}</p>
            </div>
          </div>
        </div>

        {/* Gestion du conseiller */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Conseiller Assigné
            </h2>
            {mode === 'view' && (
              <Button
                onClick={() => setMode('assign')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                {etudiant.conseiller ? 'Modifier le Conseiller' : 'Assigner un Conseiller'}
              </Button>
            )}
          </div>

          {mode === 'view' ? (
            <ConseillerInfo
              etudiantId={etudiant.id.toString()}
              etudiantNom={`${etudiant.prenom} ${etudiant.nom}`}
              showAssignButton={false}
              onConseillerUpdated={handleConseillerUpdated}
            />
          ) : (
            <AssignConseiller
              etudiantId={etudiant.id.toString()}
              etudiantNom={`${etudiant.prenom} ${etudiant.nom}`}
              currentConseiller={etudiant.conseiller || null}
              onSuccess={handleConseillerUpdated}
              onCancel={() => setMode('view')}
            />
          )}
        </div>

        {/* Actions supplémentaires */}
        <div className="mt-6 flex justify-center space-x-4">
          <Button
            onClick={() => navigate(`/admin/etudiants/${etudiant.id}/edit`)}
            variant="outline"
            className="border border-blue-300 text-blue-600 hover:bg-blue-50"
          >
            Modifier l'Étudiant
          </Button>
          <Button
            onClick={() => navigate(`/admin/etudiants/${etudiant.id}/view`)}
            variant="outline"
            className="border border-green-300 text-green-600 hover:bg-green-50"
          >
            Voir le Profil Complet
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EtudiantConseillerManager;
