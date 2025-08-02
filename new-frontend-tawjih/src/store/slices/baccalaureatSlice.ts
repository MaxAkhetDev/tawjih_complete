import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { baccalaureatApi } from '../../services/baccalaureatApi';

// Define the Baccalaureat type
export interface Baccalaureat {
  id: string;
  etudiant_id: string;
  etab_nom_1bac: string;
  etab_adresse: string;
  etab_nom_2bac: string;
  etab_type: string;
  option: string;
  bac_type: string;
  annee_1bac: number;
  annee_2bac: number;
  filiere_1bac: string;
  filiere_2bac: string;
}

export const fetchBaccalaureats = createAsyncThunk<Baccalaureat[], void, { rejectValue: string }>(
  'baccalaureat/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.fetchAll();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des baccalauréats');
    }
  }
);

export const createBaccalaureat = createAsyncThunk<Baccalaureat, Partial<Baccalaureat>, { rejectValue: string }>(
  'baccalaureat/create',
  async (data, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
    }
  }
);

export const updateBaccalaureat = createAsyncThunk<Baccalaureat, { id: string; data: Partial<Baccalaureat> }, { rejectValue: string }>(
  'baccalaureat/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
    }
  }
);

export const deleteBaccalaureat = createAsyncThunk<string, string, { rejectValue: string }>(
  'baccalaureat/delete',
  async (id, { rejectWithValue }) => {
    try {
      await baccalaureatApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
    }
  }
);

export const fetchBaccalaureatsByEtudiant = createAsyncThunk<Baccalaureat[], string, { rejectValue: string }>(
  'baccalaureat/fetchByEtudiant',
  async (etudiantId, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.fetchByEtudiant(etudiantId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des baccalauréats');
    }
  }
);


interface BaccalaureatState {
  items: Baccalaureat[];
  loading: boolean;
  error: string | null;
  currentBaccalaureat: Baccalaureat | null;
}

const initialState: BaccalaureatState = {
  items: [],
  loading: false,
  error: null,
  currentBaccalaureat: null,
};

const baccalaureatSlice = createSlice({
  name: 'baccalaureat',
  initialState,
  reducers: {
    setCurrentBaccalaureat: (state, action: PayloadAction<Baccalaureat | null>) => {
      state.currentBaccalaureat = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBaccalaureats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBaccalaureats.fulfilled, (state, action: PayloadAction<Baccalaureat[]>) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchBaccalaureats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchBaccalaureatsByEtudiant.fulfilled, (state, action: PayloadAction<Baccalaureat[]>) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createBaccalaureat.fulfilled, (state, action: PayloadAction<Baccalaureat>) => {
        state.items.push(action.payload);
      })
      .addCase(updateBaccalaureat.fulfilled, (state, action: PayloadAction<Baccalaureat>) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteBaccalaureat.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  },
});

export const { setCurrentBaccalaureat } = baccalaureatSlice.actions;
export default baccalaureatSlice.reducer;