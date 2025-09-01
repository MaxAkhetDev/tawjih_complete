import React from 'react';
import { useMessaging } from '../hooks/useMessaging';
import { messageApi } from '../services/modernMessageApi';

/**
 * Composant de test pour vérifier la logique des rôles
 * Secrétaires/Employés vs Conseillers/Admins
 */
export const TestRoleLogic: React.FC = () => {
  const [testResults, setTestResults] = React.useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = React.useState(false);

  const testRoleEndpoints = async () => {
    setIsLoading(true);
    const results: Record<string, any> = {};

    try {
      // Test 1: Endpoint /contacts
      try {
        const contactsResponse = await messageApi.getContacts();
        results.contacts = {
          success: true,
          data: contactsResponse,
          endpoint: '/api/v1/messages/contacts'
        };
      } catch (error) {
        results.contacts = {
          success: false,
          error: error,
          endpoint: '/api/v1/messages/contacts'
        };
      }

      // Test 2: Endpoint /available-users
      try {
        const availableUsersResponse = await messageApi.getAvailableUsers();
        results.availableUsers = {
          success: true,
          data: availableUsersResponse,
          endpoint: '/api/v1/messages/available-users'
        };
      } catch (error) {
        results.availableUsers = {
          success: false,
          error: error,
          endpoint: '/api/v1/messages/available-users'
        };
      }

      // Test 3: Endpoint /my-counselor
      try {
        const counselorResponse = await messageApi.getMyCounselor();
        results.myCounselor = {
          success: true,
          data: counselorResponse,
          endpoint: '/api/v1/messages/my-counselor'
        };
      } catch (error) {
        results.myCounselor = {
          success: false,
          error: error,
          endpoint: '/api/v1/messages/my-counselor'
        };
      }

      setTestResults(results);
    } catch (error) {
      console.error('Erreur lors des tests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          🧪 Test de Logique des Rôles - Messagerie
        </h1>

        <div className="mb-6">
          <button
            onClick={testRoleEndpoints}
            disabled={isLoading}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >
            {isLoading ? 'Test en cours...' : 'Tester les endpoints'}
          </button>
        </div>

        {Object.keys(testResults).length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Résultats des tests</h2>

            {/* Test /contacts */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                📋 Endpoint /contacts
                {testResults.contacts?.success ? (
                  <span className="text-green-600">✅</span>
                ) : (
                  <span className="text-red-600">❌</span>
                )}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Usage:</strong> Conseillers et Admins - Conversations existantes
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm">
                <pre>{JSON.stringify(testResults.contacts, null, 2)}</pre>
              </div>
            </div>

            {/* Test /available-users */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                👥 Endpoint /available-users
                {testResults.availableUsers?.success ? (
                  <span className="text-green-600">✅</span>
                ) : (
                  <span className="text-red-600">❌</span>
                )}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Usage:</strong> Secrétaires et Employés - Tous les étudiants
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm">
                <pre>{JSON.stringify(testResults.availableUsers, null, 2)}</pre>
              </div>
            </div>

            {/* Test /my-counselor */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                🎓 Endpoint /my-counselor
                {testResults.myCounselor?.success ? (
                  <span className="text-green-600">✅</span>
                ) : (
                  <span className="text-red-600">❌</span>
                )}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Usage:</strong> Étudiants uniquement - Conseiller assigné
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm">
                <pre>{JSON.stringify(testResults.myCounselor, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Logique attendue</h3>
          <ul className="text-blue-800 text-sm space-y-1">
            <li><strong>Étudiants:</strong> Utilisent /my-counselor (conseiller assigné)</li>
            <li><strong>Conseillers/Admins:</strong> Utilisent /contacts (conversations existantes)</li>
            <li><strong>Secrétaires/Employés:</strong> Utilisent /available-users (tous les étudiants)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
