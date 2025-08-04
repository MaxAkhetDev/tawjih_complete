import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { baccalaureatApi } from '../../services/baccalaureatApi';

// Define the Baccalaureat type
export interface BaccalaureatNote {
  // Champs du modèle principal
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

  // Champs du modèle Note (flat)
  moy_regional: number;
  note_ar_regional: number;
  note_fr_regional: number;
  moy_general_cc_1bac: number;
  moy_cc_s1_2bac: number;
  note_cc_math: number;
  note_cc_pc: number;
  note_cc_fr: number;
  note_cc_ang: number;
  note_cc_sp: number;

  // URLs des fichiers (flat)
  attestation_bac_url?: string;
  attestation_bac_digital_url?: string;
  releve_note_national_url?: string;
  releve_note_regional_url?: string;
  releve_note_s1_2bac_url?: string;
  releve_note_s2_2bac_url?: string;
  releve_note_s1_1bac_url?: string;
  releve_note_s2_1bac_url?: string;
}

export const fetchBaccalaureats = createAsyncThunk<BaccalaureatNote[], void, { rejectValue: string }>(
  'baccalaureat/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.fetchAll();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des baccalauréats');
    }
  }
);

export const createBaccalaureat = createAsyncThunk<BaccalaureatNote, Partial<BaccalaureatNote>, { rejectValue: string }>(
  'baccalaureat/create',
  async (data, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
    }
  }
);

export const updateBaccalaureat = createAsyncThunk<BaccalaureatNote, { etu_id: string; data: Partial<BaccalaureatNote> }, { rejectValue: string }>(
  'baccalaureat/update',
  async ({ etu_id, data }, { rejectWithValue }) => {
    try {
      return await baccalaureatApi.update(etu_id, data);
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

export const fetchBaccalaureatsByEtudiant = createAsyncThunk<BaccalaureatNote | null, string, { rejectValue: string }>(
  'baccalaureat/fetchByEtudiant',
  async (etudiantId, { rejectWithValue }) => {
    try {
      const result = await baccalaureatApi.fetchByEtudiant(etudiantId);
      // Si l'API retourne un tableau, prendre le premier élément, sinon retourner l'objet ou null
      if (Array.isArray(result)) {
        return result.length > 0 ? result[0] : null;
      }
      return result ?? null;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des baccalauréats');
    }
  }
);


interface BaccalaureatState {
  items: BaccalaureatNote[];
  loading: boolean;
  error: string | null;
  currentBaccalaureat: BaccalaureatNote | null;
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
    setCurrentBaccalaureat: (state, action: PayloadAction<BaccalaureatNote | null>) => {
      state.currentBaccalaureat = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBaccalaureats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBaccalaureats.fulfilled, (state, action: PayloadAction<BaccalaureatNote[]>) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchBaccalaureats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchBaccalaureatsByEtudiant.fulfilled, (state, action: PayloadAction<BaccalaureatNote | null>) => {
        if (action.payload) {
          state.items = [action.payload];
          state.currentBaccalaureat = action.payload;
        } else {
          state.items = [];
          state.currentBaccalaureat = null;
        }
        state.loading = false;
      })
      .addCase(createBaccalaureat.fulfilled, (state, action: PayloadAction<BaccalaureatNote>) => {
        state.items.push(action.payload);
      })
      .addCase(updateBaccalaureat.fulfilled, (state, action: PayloadAction<BaccalaureatNote>) => {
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