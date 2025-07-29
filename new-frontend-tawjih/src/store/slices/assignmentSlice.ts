import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { assignationApi } from '../../services/assignationApi';

export const fetchAssignations = createAsyncThunk('assignation/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await assignationApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des assignations');
  }
});

// Alias for compatibility with imports expecting fetchAssignments
export { fetchAssignations as fetchAssignments };

export const createAssignation = createAsyncThunk('assignation/create', async (data, { rejectWithValue }) => {
  try {
    return await assignationApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateAssignation = createAsyncThunk('assignation/update', async ({ id, data }: { id: string, data: any }, { rejectWithValue }) => {
  try {
    return await assignationApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteAssignation = createAsyncThunk('assignation/delete', async (id: string, { rejectWithValue }) => {
  try {
    return await assignationApi.delete(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchActiveAssignation = createAsyncThunk('assignation/fetchActive', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await assignationApi.fetchActiveByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de l\'assignation active');
  }
});


interface AssignationState {
  dbAssignations: any[];
  assignationInfo: any | null;
  loading: boolean;
  error: string | null;
  activeAssignation: any | null;
}

const initialState: AssignationState = {
  dbAssignations: [],
  assignationInfo: null,
  loading: false,
  error: null,
  activeAssignation: null,
};

const assignationSlice = createSlice({
  name: 'assignation',
  initialState,
  reducers: {
    setAssignationInfo: (state, action) => {
      state.assignationInfo = action.payload;
    },
    viderListe: (state) => {
      state.dbAssignations = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssignations.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAssignations = action.payload as any[];
        state.error = null;
      })
      .addCase(fetchAssignations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchActiveAssignation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveAssignation.fulfilled, (state, action) => {
        state.loading = false;
        state.activeAssignation = action.payload;
        state.error = null;
      })
      .addCase(fetchActiveAssignation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createAssignation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAssignation.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAssignations.push(action.payload);
        state.error = null;
      })
      .addCase(createAssignation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateAssignation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAssignation.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload as { id: string };
        const idx = state.dbAssignations.findIndex(x => x.id === payload.id);
        if (idx !== -1) state.dbAssignations[idx] = payload;
        state.error = null;
      })
      .addCase(updateAssignation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteAssignation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAssignation.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAssignations = state.dbAssignations.filter(x => x.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteAssignation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setAssignationInfo, viderListe } = assignationSlice.actions;
// Real implementation: reassign a student to a new assignment
export const reassignStudent = createAsyncThunk('assignation/reassignStudent', async ({ id, data }: { id: string, data: any }, { rejectWithValue }) => {
  try {
    return await assignationApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la réaffectation');
  }
});
export default assignationSlice.reducer;