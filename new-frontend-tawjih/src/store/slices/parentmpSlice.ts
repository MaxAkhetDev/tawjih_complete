import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { parentmpApi, Parentmp } from '../../services/parentmpApi';

interface ParentmpState {
  items: Parentmp[];
  loading: boolean;
  error: string | null;
  currentParentmp: Parentmp | null;
}

const initialState: ParentmpState = {
  items: [],
  loading: false,
  error: null,
  currentParentmp: null
};

export const fetchParents = createAsyncThunk('parentmp/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await parentmpApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des parents');
  }
});

export const createParent = createAsyncThunk('parentmp/create', async (data: Partial<Parentmp>, { rejectWithValue }) => {
  try {
    return await parentmpApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateParent = createAsyncThunk('parentmp/update', async ({ id, data }: { id: string, data: Partial<Parentmp> }, { rejectWithValue }) => {
  try {
    return await parentmpApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteParent = createAsyncThunk('parentmp/delete', async (id: string, { rejectWithValue }) => {
  try {
    await parentmpApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchParentById = createAsyncThunk('parentmp/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await parentmpApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du parent');
  }
});

export const fetchParentsByEtudiant = createAsyncThunk('parentmp/fetchByEtudiant', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await parentmpApi.fetchByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des parents');
  }
});

const parentmpSlice = createSlice({
  name: 'parentmp',
  initialState,
  reducers: {
    setCurrentParentmp: (state, action) => {
      state.currentParentmp = action.payload;
    },
    clearCurrentParentmp: (state) => {
      state.currentParentmp = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all parentmps
      .addCase(fetchParents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchParents.fulfilled, (state, action) => {
        state.items = action.payload as Parentmp[];
        state.loading = false;
      })
      .addCase(fetchParents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create parentmp
      .addCase(createParent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createParent.fulfilled, (state, action) => {
        state.items.push(action.payload as Parentmp);
        state.loading = false;
      })
      .addCase(createParent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update parentmp
      .addCase(updateParent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateParent.fulfilled, (state, action) => {
        const updatedParentmp = action.payload as Parentmp;
        const index = state.items.findIndex(item => item.id === updatedParentmp.id);
        if (index !== -1) {
          state.items[index] = updatedParentmp;
        }
        if (state.currentParentmp?.id === updatedParentmp.id) {
          state.currentParentmp = updatedParentmp;
        }
        state.loading = false;
      })
      .addCase(updateParent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete parentmp
      .addCase(deleteParent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteParent.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter(item => item.id !== deletedId);
        if (state.currentParentmp?.id === deletedId) {
          state.currentParentmp = null;
        }
        state.loading = false;
      })
      .addCase(deleteParent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch parentmp by ID
      .addCase(fetchParentById.fulfilled, (state, action) => {
        state.currentParentmp = action.payload as Parentmp;
      })
      .addCase(fetchParentById.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Fetch parentmps by student
      .addCase(fetchParentsByEtudiant.fulfilled, (state, action) => {
        state.items = action.payload as Parentmp[];
      })
      .addCase(fetchParentsByEtudiant.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentParentmp, clearCurrentParentmp, clearError } = parentmpSlice.actions;
export default parentmpSlice.reducer;
