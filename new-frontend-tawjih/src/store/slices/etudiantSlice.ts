import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { etudiantApi } from '../../services/etudiantApi';

export const fetchEtudiants = createAsyncThunk('etudiant/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await etudiantApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des étudiants');
  }
});

export const createEtudiant = createAsyncThunk('etudiant/create', async (data, { rejectWithValue }) => {
  try {
    return await etudiantApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateEtudiant = createAsyncThunk('etudiant/update', async ({ id, data }: { id: string, data: any }, { rejectWithValue }) => {
  try {
    return await etudiantApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteEtudiant = createAsyncThunk('etudiant/delete', async (id: string, { rejectWithValue }) => {
  try {
    return await etudiantApi.delete(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchEtudiantById = createAsyncThunk('etudiant/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await etudiantApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de l\'étudiant');
  }
});

interface Etudiant {
  id: string;
  // add other properties as needed
  [key: string]: any;
}

interface EtudiantState {
  items: Etudiant[];
  loading: boolean;
  error: string | null;
  currentEtudiant: Etudiant | null;
  etudiantInfo: any;
  parents: any[];
  tuteur: any[];
  baccalaureat: any[];
  loisirs: any[];
  langues: any[];
  abonnements: any[];
}

const initialState: EtudiantState = {
  items: [],
  loading: false,
  error: null,
  currentEtudiant: null,
  etudiantInfo: {},
  parents: [],
  tuteur: [],
  baccalaureat: [],
  loisirs: [],
  langues: [],
  abonnements: []
};

const etudiantSlice = createSlice({
  name: 'etudiant',
  initialState,
  reducers: {
    setCurrentEtudiant: (state, action) => {
      state.currentEtudiant = action.payload;
    },
    clearEtudiantList: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEtudiants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEtudiants.fulfilled, (state, action) => {
        state.items = action.payload as Etudiant[];
        state.loading = false;
      })
      .addCase(fetchEtudiants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchEtudiantById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEtudiantById.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.etudiantInfo = payload.etudiant || payload;
        state.parents = payload.parents || [];
        state.tuteur = payload.tuteur || [];
        state.baccalaureat = payload.baccalaureat || [];
        state.loisirs = payload.loisirs || [];
        state.langues = payload.langues || [];
        state.abonnements = payload.abonnements || [];
      })
      .addCase(fetchEtudiantById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createEtudiant.fulfilled, (state, action) => {
        state.items.push(action.payload as Etudiant);
        state.etudiantInfo = action.payload;
      })
      .addCase(updateEtudiant.fulfilled, (state, action) => {
        const updatedEtudiant = action.payload as Etudiant;
        const index = state.items.findIndex(item => item.id === updatedEtudiant.id);
        if (index !== -1) {
          state.items[index] = updatedEtudiant;
        }
        state.etudiantInfo = updatedEtudiant;
      })
      .addCase(deleteEtudiant.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { setCurrentEtudiant, clearEtudiantList } = etudiantSlice.actions;
export default etudiantSlice.reducer;