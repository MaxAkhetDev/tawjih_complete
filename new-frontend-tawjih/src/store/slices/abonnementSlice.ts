
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

interface Abonnement {
  id: number | string;
  etudiant_id: number | string;
  offre_id: number | string;
  date_debut: string;
  date_fin: string;
  statut: string;
  montant?: number;
  methode_paiement?: string;
}

interface AbonnementState {
  dbAbonnements: Abonnement[];
  loading: boolean;
  error: string | null;
}

const initialState: AbonnementState = {
  dbAbonnements: [],
  loading: false,
  error: null,
};

export const getAbonnements = createAsyncThunk<Abonnement[]>('abonnement/getAbonnements', async () => {
  const res = await api.get<Abonnement[]>('/api/v1/abonnements');
  return res.data;
});

export const getAbonnementsByEtdId = createAsyncThunk<Abonnement[], number | string>(
  'abonnement/getAbonnementsByEtdId',
  async (etudiantId: number | string) => {
    const res = await api.get<Abonnement[]>(`/api/v1/abonnements/etudiant/${etudiantId}`);
    return res.data;
  }
);

export const createAbonnement = createAsyncThunk('abonnement/createAbonnement', async (data: Partial<Abonnement>) => {
  const res = await api.post('/api/v1/abonnements', data);
  return res.data;
});

export const updateAbonnement = createAsyncThunk('abonnement/updateAbonnement', async ({ id, ...content }: any) => {
  const res = await api.put(`/api/v1/abonnements/${id}`, content);
  return res.data;
});

export const deleteAbonnement = createAsyncThunk('abonnement/deleteAbonnement', async (id: number | string) => {
  const res = await api.delete(`/api/v1/abonnements/${id}`);
  return { id };
});

const abonnementSlice = createSlice({
  name: 'abonnement',
  initialState,
  reducers: {
    viderListe: (state) => { state.dbAbonnements = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAbonnements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAbonnements.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAbonnements = action.payload;
        state.error = null;
      })
      .addCase(getAbonnements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })
      .addCase(getAbonnementsByEtdId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAbonnementsByEtdId.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAbonnements = action.payload;
        state.error = null;
      })
      .addCase(getAbonnementsByEtdId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })
      .addCase(createAbonnement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAbonnement.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAbonnements.push(action.payload as Abonnement);
        state.error = null;
      })
      .addCase(createAbonnement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })
      .addCase(updateAbonnement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAbonnement.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload as Abonnement;
        const idx = state.dbAbonnements.findIndex(x => x.id === payload.id);
        if (idx !== -1) state.dbAbonnements[idx] = payload;
        state.error = null;
      })
      .addCase(updateAbonnement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })
      .addCase(deleteAbonnement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAbonnement.fulfilled, (state, action) => {
        state.loading = false;
        state.dbAbonnements = state.dbAbonnements.filter(x => x.id !== action.payload.id);
        state.error = null;
      })
      .addCase(deleteAbonnement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      });
  }
});

export const { viderListe } = abonnementSlice.actions;
export default abonnementSlice.reducer;