// Récupère le tuteur par l'id de l'étudiant (nouvelle route Laravel)
export const getTuteurByEtudiantId = createAsyncThunk('tuteur/getByEtudiantId', async (etudiantId: string, { rejectWithValue }) => {
  try {
    const res = await tuteurApi.getByEtudiantId(etudiantId);
    if (!res.status) {
      return rejectWithValue(res.message || 'Aucun tuteur trouvé pour cet étudiant.');
    }
    return res.tuteur;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du tuteur');
  }
});

// Met à jour le tuteur par l'id de l'étudiant (nouvelle route Laravel)
export const updateTuteurByEtudiantId = createAsyncThunk('tuteur/updateByEtudiantId', async ({ etudiantId, data }: { etudiantId: string, data: Partial<Tuteur> }, { rejectWithValue }) => {
  try {
    const res = await tuteurApi.updateByEtudiantId(etudiantId, data);
    if (!res.status) {
      return rejectWithValue(res.message || 'Erreur lors de la modification du tuteur');
    }
    return res.tuteur;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification du tuteur');
  }
});
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tuteurApi, Tuteur } from '../../services/tuteurApi';

interface TuteurState {
  items: Tuteur[];
  loading: boolean;
  error: string | null;
  currentTuteur: Tuteur | null;
}

const initialState: TuteurState = {
  items: [],
  loading: false,
  error: null,
  currentTuteur: null
};

export const fetchTuteurs = createAsyncThunk('tuteur/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await tuteurApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des tuteurs');
  }
});

export const createTuteur = createAsyncThunk('tuteur/create', async (data: Partial<Tuteur>, { rejectWithValue }) => {
  try {
    return await tuteurApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateTuteur = createAsyncThunk('tuteur/update', async ({ id, data }: { id: string, data: Partial<Tuteur> }, { rejectWithValue }) => {
  try {
    return await tuteurApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});

export const deleteTuteur = createAsyncThunk('tuteur/delete', async (id: string, { rejectWithValue }) => {
  try {
    await tuteurApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const fetchTuteurById = createAsyncThunk('tuteur/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await tuteurApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du tuteur');
  }
});

export const fetchTuteurByEtudiant = createAsyncThunk('tuteur/fetchByEtudiant', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await tuteurApi.fetchByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du tuteur');
  }
});

const tuteurSlice = createSlice({
  name: 'tuteur',
  initialState,
  reducers: {
    setCurrentTuteur: (state, action) => {
      state.currentTuteur = action.payload;
    },
    clearCurrentTuteur: (state) => {
      state.currentTuteur = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get tuteur by etudiantId
      .addCase(getTuteurByEtudiantId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTuteurByEtudiantId.fulfilled, (state, action) => {
        state.currentTuteur = action.payload as Tuteur;
        state.loading = false;
      })
      .addCase(getTuteurByEtudiantId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update tuteur by etudiantId
      .addCase(updateTuteurByEtudiantId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTuteurByEtudiantId.fulfilled, (state, action) => {
        const updatedTuteur = action.payload as Tuteur;
        const index = state.items.findIndex(item => item.id === updatedTuteur.id);
        if (index !== -1) {
          state.items[index] = updatedTuteur;
        }
        if (state.currentTuteur?.id === updatedTuteur.id) {
          state.currentTuteur = updatedTuteur;
        }
        state.loading = false;
      })
      .addCase(updateTuteurByEtudiantId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch all tuteurs
      .addCase(fetchTuteurs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTuteurs.fulfilled, (state, action) => {
        state.items = action.payload as Tuteur[];
        state.loading = false;
      })
      .addCase(fetchTuteurs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create tuteur
      .addCase(createTuteur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTuteur.fulfilled, (state, action) => {
        state.items.push(action.payload as Tuteur);
        state.loading = false;
      })
      .addCase(createTuteur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update tuteur
      .addCase(updateTuteur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTuteur.fulfilled, (state, action) => {
        const updatedTuteur = action.payload as Tuteur;
        const index = state.items.findIndex(item => item.id === updatedTuteur.id);
        if (index !== -1) {
          state.items[index] = updatedTuteur;
        }
        if (state.currentTuteur?.id === updatedTuteur.id) {
          state.currentTuteur = updatedTuteur;
        }
        state.loading = false;
      })
      .addCase(updateTuteur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete tuteur
      .addCase(deleteTuteur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTuteur.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter(item => item.id !== deletedId);
        if (state.currentTuteur?.id === deletedId) {
          state.currentTuteur = null;
        }
        state.loading = false;
      })
      .addCase(deleteTuteur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch tuteur by ID
      .addCase(fetchTuteurById.fulfilled, (state, action) => {
        state.currentTuteur = action.payload as Tuteur;
      })
      .addCase(fetchTuteurById.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Fetch tuteur by student
      .addCase(fetchTuteurByEtudiant.fulfilled, (state, action) => {
        state.currentTuteur = action.payload as Tuteur;
      })
      .addCase(fetchTuteurByEtudiant.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentTuteur, clearCurrentTuteur, clearError } = tuteurSlice.actions;
export default tuteurSlice.reducer;
