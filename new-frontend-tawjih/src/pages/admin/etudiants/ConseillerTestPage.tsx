import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';

export const ConseillerTestPage: React.FC = () => {
  const navigate = useNavigate();

  const testRoutes = [
    {
      label: 'Liste des étudiants (AdvancedList)',
      path: '/admin/etudiants',
      description: 'Page principale avec filtres et boutons Conseiller'
    },
    {
      label: 'Liste des étudiants (Simple)',
      path: '/admin/etudiants/simple',
      description: 'Page simple avec EtudiantDataTable et boutons'
    },
    {
      label: 'Gérer conseiller - Étudiant #1',
      path: '/admin/etudiants/1/conseiller',
      description: 'Page de gestion du conseiller pour étudiant ID 1'
    },
    {
      label: 'Gérer conseiller - Étudiant #2',
      path: '/admin/etudiants/2/conseiller',
      description: 'Page de gestion du conseiller pour étudiant ID 2'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            🧪 Test de l'Assignation des Conseillers (Employés & Secrétaires)
          </h1>
          <p className="text-gray-600 mb-6">
            Cette page permet de tester l'assignation des employés et secrétaires comme conseillers aux étudiants.
          </p>
        </div>

        <div className="space-y-4">
          {testRoutes.map((route, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{route.label}</h3>
                  <p className="text-sm text-gray-600 mt-1">{route.description}</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 inline-block">
                    {route.path}
                  </code>
                </div>
                <Button
                  onClick={() => navigate(route.path)}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Tester
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            🔍 Vérifications à effectuer
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✅ Les boutons "Conseiller" apparaissent dans la liste des étudiants</li>
            <li>✅ Cliquer sur "Conseiller" redirige vers /admin/etudiants/[ID]/conseiller</li>
            <li>✅ La page de gestion du conseiller se charge correctement</li>
            <li>✅ Le formulaire d'assignation affiche les employés et secrétaires</li>
            <li>✅ L'assignation fonctionne et envoie les bonnes données à l'API</li>
            <li>✅ Le retour à la liste fonctionne</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            🛠️ APIs utilisées
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Frontend APIs:</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• conseillerApi.fetchConseillers()</li>
                <li>• conseillerApi.assignConseiller()</li>
                <li>• conseillerApi.getConseillerDeEtudiant()</li>
                <li>• adminEtudiantApi.fetchById()</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Backend Endpoints:</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• GET /api/v1/users (filtré pour employee & secretaire)</li>
                <li>• POST /api/v1/etudiants/&#123;id&#125;/assign-conseiller (ou PUT si non disponible)</li>
                <li>• GET /api/v1/etudiants/&#123;id&#125;/conseiller</li>
                <li>• GET /api/v1/etudiants/&#123;id&#125;</li>
                <li>• PUT /api/v1/etudiants/&#123;id&#125; (fallback pour assignation)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <Button
            onClick={() => navigate('/admin')}
            variant="outline"
            className="border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Retour au Dashboard Admin
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConseillerTestPage;
