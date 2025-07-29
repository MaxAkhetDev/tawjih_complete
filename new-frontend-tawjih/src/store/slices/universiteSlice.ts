import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { universiteApi, Universite } from '../../services/universiteApi';

interface UniversiteState {
  items: Universite[];
  loading: boolean;
  error: string | null;
  currentUniversite: Universite | null;
  filters: {
    ville: string;
    type: string;
    search: string;
  };
}

const initialState: UniversiteState = {
  items: [],
  loading: false,
  error: null,
  currentUniversite: null,
  filters: {
    ville: '',
    type: '',
    search: ''
  }
};

export const fetchUniversites = createAsyncThunk('universite/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await universiteApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des universités');
  }
});

export const createUniversite = createAsyncThunk('universite/create', async (data: Partial<Universite>, { rejectWithValue }) => {
  try {
    return await universiteApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateUniversite = createAsyncThunk('universite/update', async ({ id, data }: { id: string, data: Partial<Universite> }, { rejectWithValue }) => {
  try {
    return await universiteApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteUniversite = createAsyncThunk('universite/delete', async (id: string, { rejectWithValue }) => {
  try {
    await universiteApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchUniversiteById = createAsyncThunk('universite/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await universiteApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de l\'université');
  }
});

const universiteSlice = createSlice({
  name: 'universite',
  initialState,
  reducers: {
    setCurrentUniversite: (state, action) => {
      state.currentUniversite = action.payload;
    },
    clearCurrentUniversite: (state) => {
      state.currentUniversite = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        ville: '',
        type: '',
        search: ''
      };
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all universites
      .addCase(fetchUniversites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUniversites.fulfilled, (state, action) => {
        state.items = action.payload as Universite[];
        state.loading = false;
      })
      .addCase(fetchUniversites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create universite
      .addCase(createUniversite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUniversite.fulfilled, (state, action) => {
        state.items.push(action.payload as Universite);
        state.loading = false;
      })
      .addCase(createUniversite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update universite
      .addCase(updateUniversite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUniversite.fulfilled, (state, action) => {
        const updatedUniversite = action.payload as Universite;
        const index = state.items.findIndex(item => item.id === updatedUniversite.id);
        if (index !== -1) {
          state.items[index] = updatedUniversite;
        }
        if (state.currentUniversite?.id === updatedUniversite.id) {
          state.currentUniversite = updatedUniversite;
        }
        state.loading = false;
      })
      .addCase(updateUniversite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete universite
      .addCase(deleteUniversite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUniversite.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter(item => item.id !== deletedId);
        if (state.currentUniversite?.id === deletedId) {
          state.currentUniversite = null;
        }
        state.loading = false;
      })
      .addCase(deleteUniversite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch universite by ID
      .addCase(fetchUniversiteById.fulfilled, (state, action) => {
        state.currentUniversite = action.payload as Universite;
      })
      .addCase(fetchUniversiteById.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { 
  setCurrentUniversite, 
  clearCurrentUniversite,
  setFilters, 
  clearFilters,
  clearError 
} = universiteSlice.actions;

export default universiteSlice.reducer;
