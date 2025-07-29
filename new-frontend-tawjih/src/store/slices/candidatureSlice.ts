import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { candidatureApi } from '../../services/candidatureApi';
import type { Candidature } from '../../models/Candidature';

interface CandidatureState {
  items: Candidature[];
  loading: boolean;
  error: string | null;
  currentCandidature: Candidature | null;
  filters: {
    statut: string;
    universite: string;
    etudiant: string;
  };
}

const initialState: CandidatureState = {
  items: [],
  loading: false,
  error: null,
  currentCandidature: null,
  filters: {
    statut: '',
    universite: '',
    etudiant: ''
  }
};

export const fetchCandidatures = createAsyncThunk('candidature/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await candidatureApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des candidatures');
  }
});

export const createCandidature = createAsyncThunk('candidature/create', async (data: Partial<Candidature>, { rejectWithValue }) => {
  try {
    return await candidatureApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateCandidature = createAsyncThunk('candidature/update', async ({ id, data }: { id: string, data: Partial<Candidature> }, { rejectWithValue }) => {
  try {
    return await candidatureApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteCandidature = createAsyncThunk('candidature/delete', async (id: string, { rejectWithValue }) => {
  try {
    await candidatureApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchCandidatureById = createAsyncThunk('candidature/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await candidatureApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de la candidature');
  }
});

export const updateCandidatureStatut = createAsyncThunk('candidature/updateStatut', async ({ id, statut }: { id: string, statut: string }, { rejectWithValue }) => {
  try {
    // Assurez-vous que la méthode updateStatut existe dans candidatureApi.
    // Si elle n'existe pas, utilisez candidatureApi.update avec le champ statut.
    return await candidatureApi.update(id, { statut });
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour du statut');
  }
});

// Alias pour compatibilité avec les imports existants
export { updateCandidatureStatut as updateStatut };

const candidatureSlice = createSlice({
  name: 'candidature',
  initialState,
  reducers: {
    setCurrentCandidature: (state, action) => {
      state.currentCandidature = action.payload;
    },
    clearCurrentCandidature: (state) => {
      state.currentCandidature = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        statut: '',
        universite: '',
        etudiant: ''
      };
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all candidatures
      .addCase(fetchCandidatures.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCandidatures.fulfilled, (state, action) => {
        state.items = action.payload as Candidature[];
        state.loading = false;
      })
      .addCase(fetchCandidatures.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create candidature
      .addCase(createCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCandidature.fulfilled, (state, action) => {
        state.items.push(action.payload as Candidature);
        state.loading = false;
      })
      .addCase(createCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update candidature
      .addCase(updateCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCandidature.fulfilled, (state, action) => {
        const updatedCandidature = action.payload as Candidature;
        const index = state.items.findIndex(item => item.id === updatedCandidature.id);
        if (index !== -1) {
          state.items[index] = updatedCandidature;
        }
        if (state.currentCandidature?.id === updatedCandidature.id) {
          state.currentCandidature = updatedCandidature;
        }
        state.loading = false;
      })
      .addCase(updateCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete candidature
      .addCase(deleteCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCandidature.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter(item => item.id !== deletedId);
        if (state.currentCandidature?.id === deletedId) {
          state.currentCandidature = null;
        }
        state.loading = false;
      })
      .addCase(deleteCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch candidature by ID
      .addCase(fetchCandidatureById.fulfilled, (state, action) => {
        state.currentCandidature = action.payload as Candidature;
      })
      .addCase(fetchCandidatureById.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Update candidature status
      .addCase(updateCandidatureStatut.fulfilled, (state, action) => {
        const updatedCandidature = action.payload as Candidature;
        const index = state.items.findIndex(item => item.id === updatedCandidature.id);
        if (index !== -1) {
          state.items[index] = updatedCandidature;
        }
        if (state.currentCandidature?.id === updatedCandidature.id) {
          state.currentCandidature = updatedCandidature;
        }
      })
      .addCase(updateCandidatureStatut.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { 
  setCurrentCandidature, 
  clearCurrentCandidature,
  setFilters, 
  clearFilters,
  clearError 
} = candidatureSlice.actions;

export default candidatureSlice.reducer;
