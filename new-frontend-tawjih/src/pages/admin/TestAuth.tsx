import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const TestAuth: React.FC = () => {
  const authState = useSelector((state: RootState) => state.auth);
  
  // Récupérer les données du localStorage
  const localToken = localStorage.getItem('authToken');
  const localUser = localStorage.getItem('user');
  
  let parsedUser = null;
  try {
    if (localUser) {
      parsedUser = JSON.parse(localUser);
    }
  } catch (error) {
    console.error('Erreur parsing user:', error);
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Test d'authentification Admin</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* État Redux */}
        <div className="bg-white p-4 rounded-lg border">
          <h2 className="text-lg font-semibold mb-3">État Redux</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Authentifié:</strong> {authState.isAuthenticated ? 'Oui' : 'Non'}</p>
            <p><strong>Rôle (state):</strong> {authState.role || 'null'}</p>
            <p><strong>Loading:</strong> {authState.loading ? 'Oui' : 'Non'}</p>
            <p><strong>Erreur:</strong> {authState.error || 'null'}</p>
            <p><strong>User ID:</strong> {authState.user?.id || 'null'}</p>
            <p><strong>User Email:</strong> {authState.user?.email || 'null'}</p>
            <p><strong>User Role:</strong> {authState.user?.role || 'null'}</p>
          </div>
        </div>

        {/* localStorage */}
        <div className="bg-white p-4 rounded-lg border">
          <h2 className="text-lg font-semibold mb-3">localStorage</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Token présent:</strong> {localToken ? 'Oui' : 'Non'}</p>
            <p><strong>Token (10 premiers chars):</strong> {localToken ? localToken.substring(0, 10) + '...' : 'null'}</p>
            <p><strong>User JSON présent:</strong> {localUser ? 'Oui' : 'Non'}</p>
            {parsedUser && (
              <>
                <p><strong>User ID (local):</strong> {parsedUser.id || 'null'}</p>
                <p><strong>User Email (local):</strong> {parsedUser.email || 'null'}</p>
                <p><strong>User Role (local):</strong> {parsedUser.role || 'null'}</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* JSON complet pour debug */}
      <div className="mt-6 bg-gray-100 p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-3">État complet (JSON)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-medium mb-2">Redux State:</h3>
            <pre className="text-xs bg-white p-2 rounded overflow-x-auto">
              {JSON.stringify(authState, null, 2)}
            </pre>
          </div>
          <div>
            <h3 className="font-medium mb-2">localStorage User:</h3>
            <pre className="text-xs bg-white p-2 rounded overflow-x-auto">
              {parsedUser ? JSON.stringify(parsedUser, null, 2) : 'null'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestAuth;
