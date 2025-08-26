import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { SimpleEtudiantForm } from '../../../components/ui/SimpleEtudiantForm';
import { User as UserType } from '../../../services/userApi';

const SimpleEtudiantCreation: React.FC = () => {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [createdUser, setCreatedUser] = useState<UserType | null>(null);

  const handleSuccess = (user: UserType) => {
    setCreatedUser(user);
    setIsCreating(false);
    
    // Optionnel : Rediriger vers la liste après quelques secondes
    setTimeout(() => {
      navigate('/admin/etudiants');
    }, 3000);
  };

  const handleCancel = () => {
    navigate('/admin/etudiants');
  };

  if (createdUser) {
    return (
      <div className="container mx-auto p-6">
        <Card className="max-w-md mx-auto bg-green-50 border-green-200">
          <CardContent className="pt-6 text-center">
            <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
            <h2 className="text-xl font-bold text-green-800 mb-2">
              Étudiant créé avec succès !
            </h2>
            <div className="text-green-700 space-y-2">
              <p><strong>Nom :</strong> {createdUser.first_name} {createdUser.last_name}</p>
              <p><strong>Email :</strong> {createdUser.email}</p>
              <p><strong>Rôle :</strong> {createdUser.role}</p>
              {createdUser.tel && <p><strong>Téléphone :</strong> {createdUser.tel}</p>}
            </div>
            <div className="mt-6 space-y-3">
              <Button
                onClick={() => navigate('/admin/etudiants')}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Retour à la liste des étudiants
              </Button>
              <Button
                onClick={() => {
                  setCreatedUser(null);
                  setIsCreating(false);
                }}
                variant="outline"
                className="w-full border-green-300 text-green-700 hover:bg-green-50"
              >
                Créer un autre étudiant
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      {/* En-tête */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          onClick={handleCancel}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Retour
        </Button>
        <div className="flex items-center gap-3">
          <User className="text-blue-600" size={24} />
          <h1 className="text-2xl font-bold text-gray-900">
            Créer un Nouvel Étudiant
          </h1>
        </div>
      </div>

      {/* Description */}
      <Card className="mb-6 bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">i</span>
            </div>
            <div className="text-blue-800">
              <h3 className="font-medium mb-1">Création Simplifiée</h3>
              <p className="text-sm">
                Cette méthode crée un utilisateur avec le rôle "étudiant". 
                L'étudiant pourra ensuite compléter ses informations depuis son espace personnel 
                ou vous pouvez les modifier via l'interface d'édition.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Formulaire de création */}
      <SimpleEtudiantForm
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
      
      {/* Options avancées */}
      <Card className="mt-6 bg-gray-50 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <span>Besoin de plus d'options ?</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            Si vous souhaitez saisir toutes les informations de l'étudiant dès maintenant 
            (parents, tuteur, baccalauréat, etc.), vous pouvez utiliser le formulaire d'inscription complet.
          </p>
          <Button
            onClick={() => navigate('/admin/etudiants/create-complet')}
            variant="outline"
            className="flex items-center gap-2"
          >
            <User size={16} />
            Formulaire d'inscription complet
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SimpleEtudiantCreation;
