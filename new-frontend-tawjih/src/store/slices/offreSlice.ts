import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { offreApi } from '../../services/offreApi';

import type { Offre } from '../../services/offreApi';

interface OffreState {
  items: Offre[];
  loading: boolean;
  error: string | null;
  currentOffre: Offre | null;
}

const initialState: OffreState = {
  items: [],
  loading: false,
  error: null,
  currentOffre: null
};

export const fetchOffres = createAsyncThunk('offre/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await offreApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des offres');
  }
});

export const fetchOffreById = createAsyncThunk('offre/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await offreApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de l\'offre');
  }
});

export const createOffre = createAsyncThunk('offre/create', async (data: Partial<Offre>, { rejectWithValue }) => {
  try {
    // On exige tous les champs sauf id, created_at, updated_at
    return await offreApi.create(data as Omit<Offre, 'id' | 'created_at' | 'updated_at'>);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateOffre = createAsyncThunk('offre/update', async ({ id, data }: { id: string, data: Partial<Offre> }, { rejectWithValue }) => {
  try {
    // On exige tous les champs sauf id, created_at, updated_at
    return await offreApi.update(id, data as Omit<Offre, 'id' | 'created_at' | 'updated_at'>);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteOffre = createAsyncThunk('offre/delete', async (id: string, { rejectWithValue }) => {
  try {
    await offreApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

const offreSlice = createSlice({
  name: 'offre',
  initialState,
  reducers: {
    setCurrentOffre: (state, action) => {
      state.currentOffre = action.payload as Offre;
    },
    clearCurrentOffre: (state) => {
      state.currentOffre = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all offres
      .addCase(fetchOffres.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffres.fulfilled, (state, action) => {
        state.items = action.payload as Offre[];
        state.loading = false;
      })
      .addCase(fetchOffres.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch offre by ID
      .addCase(fetchOffreById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffreById.fulfilled, (state, action) => {
        state.currentOffre = action.payload as Offre;
        state.loading = false;
      })
      .addCase(fetchOffreById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create offre
      .addCase(createOffre.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOffre.fulfilled, (state, action) => {
        state.items.push(action.payload as Offre);
        state.loading = false;
      })
      .addCase(createOffre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update offre
      .addCase(updateOffre.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOffre.fulfilled, (state, action) => {
        const payload = action.payload as Offre;
        const index = state.items.findIndex(item => item.id === payload.id);
        if (index !== -1) {
          state.items[index] = payload;
        }
        if (state.currentOffre?.id === payload.id) {
          state.currentOffre = payload;
        }
        state.loading = false;
      })
      .addCase(updateOffre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete offre
      .addCase(deleteOffre.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOffre.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentOffre?.id === action.payload) {
          state.currentOffre = null;
        }
        state.loading = false;
      })
      .addCase(deleteOffre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentOffre, clearCurrentOffre, clearError } = offreSlice.actions;

// Selector pour compatibilité avec les imports existants
export const selectOffre = (state: any) => state.offre.currentOffre;
export default offreSlice.reducer;