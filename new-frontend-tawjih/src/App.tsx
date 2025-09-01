import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import { ToastContainer } from 'react-toastify';
import { store, RootState, AppDispatch } from './store/store';
import i18n from './i18n/index';
import AppRouter from './router/AppRouter';
import { checkAuthStatus } from './store/slices/authSlice';
import 'react-toastify/dist/ReactToastify.css';

// Composant pour vérifier l'authentification au démarrage
const AuthChecker: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Vérifier l'authentification si un token existe mais qu'on n'est pas encore authentifié
    const token = localStorage.getItem('authToken');
    if (token && !isAuthenticated) {
      dispatch(checkAuthStatus());
    }
  }, [dispatch, isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

function App() {
  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <AuthChecker>
          <AppRouter />
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </AuthChecker>
      </I18nextProvider>
    </Provider>
  );
}

export default App;
