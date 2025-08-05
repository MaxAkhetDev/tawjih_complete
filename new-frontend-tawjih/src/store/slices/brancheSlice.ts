import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { brancheApi, Branche } from '../../services/brancheApi';


interface BrancheState {
  items: Branche[];
  loading: boolean;
  error: string | null;
  currentBranche: Branche | null;
}

const initialState: BrancheState = {
  items: [],
  loading: false,
  error: null,
  currentBranche: null
};

export const fetchBranches = createAsyncThunk('branche/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await brancheApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des branches');
  }
});

export const fetchBrancheById = createAsyncThunk('branche/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await brancheApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de la branche');
  }
});



export const createBranche = createAsyncThunk('branche/create', async (data: Partial<Branche>, { rejectWithValue }) => {
  try {
    // On exige tous les champs sauf id, created_at, updated_at
    return await brancheApi.create(data as Omit<Branche, 'id' | 'created_at' | 'updated_at'>);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateBranche = createAsyncThunk('branche/update', async ({ id, data }: { id: string, data: Partial<Branche> }, { rejectWithValue }) => {
  try {
    // On exige tous les champs sauf id, created_at, updated_at
    return await brancheApi.update(id, data as Omit<Branche, 'id' | 'created_at' | 'updated_at'>);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteBranche = createAsyncThunk('branche/delete', async (id: string, { rejectWithValue }) => {
  try {
    await brancheApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

const brancheSlice = createSlice({
  name: 'branche',
  initialState,
  reducers: {
    setCurrentBranche: (state, action) => {
      state.currentBranche = action.payload;
    },
    clearCurrentBranche: (state) => {
      state.currentBranche = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all branches
      .addCase(fetchBranches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchBranches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch branche by ID
      .addCase(fetchBrancheById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBrancheById.fulfilled, (state, action) => {
        state.currentBranche = action.payload;
        state.loading = false;
      })
      .addCase(fetchBrancheById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create branche
      .addCase(createBranche.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBranche.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.loading = false;
      })
      .addCase(createBranche.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update branche
      .addCase(updateBranche.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBranche.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentBranche?.id === action.payload.id) {
          state.currentBranche = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateBranche.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete branche
      .addCase(deleteBranche.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBranche.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentBranche?.id === action.payload) {
          state.currentBranche = null;
        }
        state.loading = false;
      })
      .addCase(deleteBranche.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentBranche, clearCurrentBranche, clearError } = brancheSlice.actions;
export default brancheSlice.reducer;