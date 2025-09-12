import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

const EtudiantEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleSave = () => {
    // TODO: Implémenter la sauvegarde
    console.log('Sauvegarde des modifications de l\'étudiant', id);
    navigate(`/employee/etudiants/view/${id}`);
  };

  const handleView = () => {
    navigate(`/employee/etudiants/view/${id}`);
  };

  const handleBack = () => {
    navigate('/employee/etudiants');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft size={18} />
                Retour à la liste
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Modifier Étudiant</h1>
                <p className="text-gray-600 mt-2">
                  Modification des informations de l'étudiant
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleView}
                className="flex items-center gap-2"
              >
                <Eye size={18} />
                Voir le profil
              </Button>
              <Button
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                <Save size={18} />
                Sauvegarder
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Page d'édition de l'étudiant #{id}
            </h2>
            <p className="text-gray-600 mb-6">
              Cette page permettra à l'employé de modifier les informations de base de l'étudiant.
            </p>
            <p className="text-sm text-gray-500">
              À implémenter : Formulaires d'édition des informations personnelles, parents, tuteur, etc.
            </p>
            <p className="text-sm text-yellow-600 mt-4">
              Note : L'employé ne peut pas assigner/modifier les conseillers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtudiantEdit;
