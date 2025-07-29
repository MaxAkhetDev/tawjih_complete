import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { villeApi, Ville } from '../../services/villeApi';

interface VilleState {
  items: Ville[];
  loading: boolean;
  error: string | null;
  currentVille: Ville | null;
  villesByRegion: { [region: string]: Ville[] };
}

const initialState: VilleState = {
  items: [],
  loading: false,
  error: null,
  currentVille: null,
  villesByRegion: {}
};

export const fetchVilles = createAsyncThunk('ville/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await villeApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des villes');
  }
});

export const fetchVilleById = createAsyncThunk('ville/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await villeApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de la ville');
  }
});

export const fetchVillesByRegion = createAsyncThunk('ville/fetchByRegion', async (region: string, { rejectWithValue }) => {
  try {
    return await villeApi.fetchByRegion(region);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des villes de la région');
  }
});

export const createVille = createAsyncThunk('ville/create', async (data: Partial<Ville>, { rejectWithValue }) => {
  try {
    return await villeApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateVille = createAsyncThunk('ville/update', async ({ id, data }: { id: string, data: Partial<Ville> }, { rejectWithValue }) => {
  try {
    return await villeApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteVille = createAsyncThunk('ville/delete', async (id: string, { rejectWithValue }) => {
  try {
    await villeApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

const villeSlice = createSlice({
  name: 'ville',
  initialState,
  reducers: {
    setCurrentVille: (state, action) => {
      state.currentVille = action.payload;
    },
    clearCurrentVille: (state) => {
      state.currentVille = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all villes
      .addCase(fetchVilles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVilles.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchVilles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch ville by ID
      .addCase(fetchVilleById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVilleById.fulfilled, (state, action) => {
        state.currentVille = action.payload;
        state.loading = false;
      })
      .addCase(fetchVilleById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch villes by region
      .addCase(fetchVillesByRegion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVillesByRegion.fulfilled, (state, action) => {
        const region = action.meta.arg;
        state.villesByRegion[region] = action.payload;
        state.loading = false;
      })
      .addCase(fetchVillesByRegion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create ville
      .addCase(createVille.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createVille.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.loading = false;
      })
      .addCase(createVille.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update ville
      .addCase(updateVille.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateVille.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentVille?.id === action.payload.id) {
          state.currentVille = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateVille.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete ville
      .addCase(deleteVille.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteVille.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentVille?.id === action.payload) {
          state.currentVille = null;
        }
        // Remove from region cache
        Object.keys(state.villesByRegion).forEach(region => {
          state.villesByRegion[region] = state.villesByRegion[region].filter(ville => ville.id !== action.payload);
        });
        state.loading = false;
      })
      .addCase(deleteVille.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentVille, clearCurrentVille, clearError } = villeSlice.actions;
export default villeSlice.reducer;