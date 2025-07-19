import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser, clearAuthState } from '../mes-composants/Slices/authSlice';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((state) => state.auth.authUser);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
      dispatch(clearAuthState());
      // Reset other critical slices
      try { dispatch({ type: 'etudiant/viderListe' }); } catch(e){}
      navigate('/auth-login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  useEffect(() => {
    if (authUser === null && !window.location.pathname.includes('/auth-')) {
      // Redirect to login if not authenticated and not on an auth page
      navigate("/auth-login", { replace: true });
    }
  }, [authUser, navigate]);

  const value = {
    authUser,
    handleLogout,
    isAuthenticated: !!authUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
