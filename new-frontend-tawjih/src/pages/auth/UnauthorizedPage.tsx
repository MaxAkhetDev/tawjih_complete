
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { logoutUser } from '../../store/slices/authSlice';

const UnauthorizedPage = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  let [charg, setCharg] = React.useState(false);
  const handleLogout = async () => {
    setCharg(true);
    await dispatch(logoutUser());
    navigate('/login', { replace: true });
    setCharg(false);
  };

  const handleGoHome = () => {
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Accès non autorisé</h1>
        <p className="mb-6 text-gray-700">Vous n'avez pas la permission d'accéder à cette page.</p>
        <div className="flex flex-col gap-3">
          <button
            onClick={handleGoHome}
            className="w-full py-2 px-4 bg-primary text-white rounded hover:bg-primary-700 transition-colors"
          >
            Retour à l'accueil
          </button>
          <button
            onClick={handleLogout}
            className="w-full py-2 px-4 bg-red-500 text-white rounded hover:bg-red-700 transition-colors"
          >
            {charg? 'Déconnexion...' : 'Se déconnecter'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
