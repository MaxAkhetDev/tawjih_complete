import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { conseillerApi, Conseiller } from '../../services/conseillerApi';
import AssignConseiller from './AssignConseiller';

interface ConseillerInfoProps {
  etudiantId: string;
  etudiantNom?: string;
  showAssignButton?: boolean;
  onConseillerUpdated?: (conseiller: Conseiller | null) => void;
}

export const ConseillerInfo: React.FC<ConseillerInfoProps> = ({
  etudiantId,
  etudiantNom,
  showAssignButton = true,
  onConseillerUpdated
}) => {
  const [conseiller, setConseiller] = useState<Conseiller | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAssignForm, setShowAssignForm] = useState(false);

  // Charger le conseiller de l'étudiant
  useEffect(() => {
    const loadConseiller = async () => {
      setLoading(true);
      try {
        const data = await conseillerApi.getConseillerDeEtudiant(etudiantId);
        setConseiller(data);
      } catch (err: any) {
        setError('Erreur lors du chargement du conseiller assigné');
        console.error('Erreur chargement conseiller:', err);
      } finally {
        setLoading(false);
      }
    };

    if (etudiantId) {
      loadConseiller();
    }
  }, [etudiantId]);

  const handleConseillerAssigned = (newConseiller: Conseiller) => {
    setConseiller(newConseiller);
    setShowAssignForm(false);
    onConseillerUpdated?.(newConseiller);
  };

  const handleAssignCancel = () => {
    setShowAssignForm(false);
  };

  if (loading) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">Chargement des informations du conseiller...</p>
      </div>
    );
  }

  if (showAssignForm) {
    return (
      <AssignConseiller
        etudiantId={etudiantId}
        etudiantNom={etudiantNom}
        currentConseiller={conseiller}
        onSuccess={handleConseillerAssigned}
        onCancel={handleAssignCancel}
      />
    );
  }

  return (
    <div className="p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-md font-medium text-gray-800">
          Conseiller Assigné
        </h4>
        {showAssignButton && (
          <Button
            onClick={() => setShowAssignForm(true)}
            variant="outline"
            className="text-sm px-3 py-1 border border-blue-300 text-blue-600 hover:bg-blue-50"
          >
            {conseiller ? 'Modifier' : 'Assigner'}
          </Button>
        )}
      </div>

      {error && (
        <div className="mb-3 p-2 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {conseiller ? (
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-medium text-sm">
                {conseiller.first_name.charAt(0)}{conseiller.last_name.charAt(0)}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {conseiller.first_name} {conseiller.last_name}
              </p>
              <p className="text-sm text-gray-600">
                {conseiller.email} • {conseiller.role === 'employee' ? 'Employé' : 'Secrétaire'}
              </p>
              {conseiller.tel && (
                <p className="text-sm text-gray-600">{conseiller.tel}</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm mb-2">
            Aucun conseiller assigné à cet étudiant
          </p>
          {showAssignButton && (
            <Button
              onClick={() => setShowAssignForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md"
            >
              Assigner un Conseiller
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ConseillerInfo;
