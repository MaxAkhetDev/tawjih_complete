import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { parleApi, Parle, CreateParleData } from '../../services/parleApi';

interface ParleState {
  items: Parle[];
  loading: boolean;
  error: string | null;
  currentParle: Parle | null;
}

const initialState: ParleState = {
  items: [],
  loading: false,
  error: null,
  currentParle: null
};

export const fetchLangues = createAsyncThunk('parle/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await parleApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des langues');
  }
});

export const fetchLanguesByEtudiant = createAsyncThunk('parle/fetchByEtudiant', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await parleApi.fetchByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des langues de l\'étudiant');
  }
});

export const createLangue = createAsyncThunk('parle/create', async (data: CreateParleData, { rejectWithValue }) => {
  try {
    return await parleApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateLangue = createAsyncThunk('parle/update', async ({ id, data }: { id: string; data: Partial<CreateParleData> }, { rejectWithValue }) => {
  try {
    return await parleApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteLangue = createAsyncThunk('parle/delete', async (id: string, { rejectWithValue }) => {
  try {
    await parleApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

const parleSlice = createSlice({
  name: 'parle',
  initialState,
  reducers: {
    setCurrentParle: (state, action) => {
      state.currentParle = action.payload;
    },
    clearCurrentParle: (state) => {
      state.currentParle = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchLangues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLangues.fulfilled, (state, action) => {
        state.items = action.payload as Parle[];
        state.loading = false;
      })
      .addCase(fetchLangues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch by student
      .addCase(fetchLanguesByEtudiant.fulfilled, (state, action) => {
        state.items = action.payload as Parle[];
      })
      .addCase(fetchLanguesByEtudiant.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Create
      .addCase(createLangue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createLangue.fulfilled, (state, action) => {
        state.items.push(action.payload as Parle);
        state.loading = false;
      })
      .addCase(createLangue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update
      .addCase(updateLangue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLangue.fulfilled, (state, action) => {
        const updatedParle = action.payload as Parle;
        const index = state.items.findIndex((item: Parle) => item.id === updatedParle.id);
        if (index !== -1) {
          state.items[index] = updatedParle;
        }
        if (state.currentParle?.id === updatedParle.id) {
          state.currentParle = updatedParle;
        }
        state.loading = false;
      })
      .addCase(updateLangue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete
      .addCase(deleteLangue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteLangue.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter((item: Parle) => item.id !== deletedId);
        if (state.currentParle?.id === deletedId) {
          state.currentParle = null;
        }
        state.loading = false;
      })
      .addCase(deleteLangue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentParle, clearCurrentParle, clearError } = parleSlice.actions;

export default parleSlice.reducer;