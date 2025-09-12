import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

const EtudiantView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/employee/etudiants/edit/${id}`);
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
                <h1 className="text-3xl font-bold text-gray-900">Profil Étudiant</h1>
                <p className="text-gray-600 mt-2">
                  Consultation du profil et des informations de l'étudiant
                </p>
              </div>
            </div>
            <Button
              onClick={handleEdit}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={18} />
              Modifier
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Page de visualisation de l'étudiant #{id}
            </h2>
            <p className="text-gray-600 mb-6">
              Cette page affichera toutes les informations détaillées de l'étudiant.
            </p>
            <p className="text-sm text-gray-500">
              À implémenter : Informations personnelles, parents, tuteur, baccalauréat, etc.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtudiantView;
