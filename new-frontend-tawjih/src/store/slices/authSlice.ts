import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../services/authApi';

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      const typedResponse = response as { token: string; user: any };
      
      // Stocker le token et les données utilisateur
      localStorage.setItem('authToken', typedResponse.token);
      localStorage.setItem('user', JSON.stringify(typedResponse.user));
      
      return typedResponse.user;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur de connexion');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData: any, { rejectWithValue }) => {
    try {
      const response = await authApi.register(userData);
      const typedResponse = response as { token: string; user: any };
      
      // Optionnel: connecter directement l'utilisateur après inscription
      localStorage.setItem('authToken', typedResponse.token);
      localStorage.setItem('user', JSON.stringify(typedResponse.user));
      
      return typedResponse.user;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur d\'inscription');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur de déconnexion');
    }
  }
);

export const checkAuthStatus = createAsyncThunk(
  'auth/checkAuthStatus',
  async (_, { rejectWithValue }) => {
    try {
      const user = await authApi.checkAuth();
      return user;
    } catch (error: any) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      return rejectWithValue(error.response?.data?.message || 'Session expirée');
    }
  }
);

// Fonction pour récupérer l'état initial depuis localStorage
const getInitialState = () => {
  const token = localStorage.getItem('authToken');
  const userString = localStorage.getItem('user');
  
  if (token && userString) {
    try {
      const user = JSON.parse(userString);
      return {
        user,
        isAuthenticated: true,
        loading: false,
        error: null as string | null,
        role: user.role || null,
        hasActiveSubscription: user.hasActiveSubscription || false,
        hasCompletedInscriptions: user.hasCompletedInscriptions || false,
      };
    } catch (error) {
      console.error('Erreur lors de la désérialisation de l\'utilisateur:', error);
      // Si erreur, nettoyer localStorage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }
  
  return {
    user: null as any,
    isAuthenticated: false,
    loading: false,
    error: null as string | null,
    role: null as string | null,
    hasActiveSubscription: false,
    hasCompletedInscriptions: false,
  };
};

const initialState = getInitialState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateUserProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        state.role = (action.payload as any).role;
        state.hasActiveSubscription = !!(action.payload as any).hasActiveSubscription;
        state.hasCompletedInscriptions = !!(action.payload as any).hasCompletedInscriptions;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        state.role = (action.payload as any).role;
        state.hasActiveSubscription = !!(action.payload as any).hasActiveSubscription;
        state.hasCompletedInscriptions = !!(action.payload as any).hasCompletedInscriptions;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
        state.error = null;
      })
      // Check auth status
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload;
        state.role = (action.payload as any).role;
        state.hasActiveSubscription = !!(action.payload as any).hasActiveSubscription;
        state.hasCompletedInscriptions = !!(action.payload as any).hasCompletedInscriptions;
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.role = null;
      });
  }
});

export const { clearError, updateUserProfile } = authSlice.actions;
export default authSlice.reducer;