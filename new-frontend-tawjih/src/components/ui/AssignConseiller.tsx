import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { conseillerApi, Conseiller } from '../../services/conseillerApi';

interface AssignConseillerProps {
  etudiantId: string;
  etudiantNom?: string;
  currentConseiller?: Conseiller | null;
  onSuccess?: (conseiller: Conseiller) => void;
  onCancel?: () => void;
}

export const AssignConseiller: React.FC<AssignConseillerProps> = ({
  etudiantId,
  etudiantNom,
  currentConseiller,
  onSuccess,
  onCancel
}) => {
  const [conseillers, setConseillers] = useState<Conseiller[]>([]);
  const [selectedConseillerId, setSelectedConseillerId] = useState<string>(
    currentConseiller?.id || ''
  );
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Charger la liste des conseillers
  useEffect(() => {
    const loadConseillers = async () => {
      setLoading(true);
      try {
        const data = await conseillerApi.fetchConseillers();
        setConseillers(data);
      } catch (err: any) {
        setError('Erreur lors du chargement des employés et secrétaires');
        console.error('Erreur chargement conseillers:', err);
      } finally {
        setLoading(false);
      }
    };

    loadConseillers();
  }, []);

  const handleAssign = async () => {
    if (!selectedConseillerId) {
      setError('Veuillez sélectionner un conseiller');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const result = await conseillerApi.assignConseiller(etudiantId, selectedConseillerId);
      
      if (result.status) {
        setSuccess(result.message);
        const assignedConseiller = conseillers.find(c => c.id === selectedConseillerId);
        if (assignedConseiller) {
          onSuccess?.(assignedConseiller);
        }
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de l\'assignation');
      console.error('Erreur assignation:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <p>Chargement des employés et secrétaires...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-md mx-auto">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Assigner un Conseiller
      </h3>
      
      {etudiantNom && (
        <p className="text-sm text-gray-600 mb-4">
          Étudiant: <span className="font-medium">{etudiantNom}</span>
        </p>
      )}

      {currentConseiller && (
        <div className="mb-4 p-3 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-800">
            Conseiller actuel: <span className="font-medium">
              {currentConseiller.first_name} {currentConseiller.last_name}
            </span>
          </p>
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="conseiller" className="block text-sm font-medium text-gray-700 mb-2">
          Sélectionner un conseiller *
        </label>
        <select
          id="conseiller"
          value={selectedConseillerId}
          onChange={(e) => setSelectedConseillerId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={saving}
        >
          <option value="">-- Choisir un conseiller --</option>
          {conseillers.map((conseiller) => (
            <option key={conseiller.id} value={conseiller.id}>
              {conseiller.first_name} {conseiller.last_name} - {conseiller.role === 'employee' ? 'Employé' : 'Secrétaire'} ({conseiller.email})
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {success}
        </div>
      )}

      <div className="flex gap-3">
        <Button
          onClick={handleAssign}
          disabled={saving || !selectedConseillerId}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50"
        >
          {saving ? 'Assignation...' : 'Assigner le Conseiller'}
        </Button>
        
        {onCancel && (
          <Button
            onClick={onCancel}
            variant="outline"
            className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-md hover:bg-gray-50"
          >
            Annuler
          </Button>
        )}
      </div>
      
      {conseillers.length === 0 && !loading && (
        <p className="text-sm text-gray-500 text-center mt-4">
          Aucun employé ou secrétaire disponible
        </p>
      )}
    </div>
  );
};

export default AssignConseiller;
