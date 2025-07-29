import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { certificatApi, Certificat, CreateCertificatData, UpdateCertificatData, CertificatFilters } from '../../services/certificatApi';

interface CertificatState {
  items: Certificat[];
  currentCertificat: Certificat | null;
  stats: {
    total: number;
    en_attente: number;
    verifies: number;
    rejetes: number;
    par_type: Record<string, number>;
    par_organisme: Record<string, number>;
  } | null;
  loading: boolean;
  error: string | null;
  uploading: boolean;
  downloadProgress: number;
}

// Actions asynchrones
export const fetchCertificats = createAsyncThunk(
  'certificat/fetchAll',
  async (
    args: { filters?: CertificatFilters } = {},
    { rejectWithValue }
  ) => {
    try {
      return await certificatApi.getAll(args.filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des certificats');
    }
  }
);

export const fetchCertificatsByEtudiant = createAsyncThunk(
  'certificat/fetchByEtudiant',
  async (etudiantId: string, { rejectWithValue }) => {
    try {
      return await certificatApi.getByEtudiant(etudiantId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des certificats');
    }
  }
);

export const fetchCertificatById = createAsyncThunk(
  'certificat/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await certificatApi.getById(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération du certificat');
    }
  }
);

export const createCertificat = createAsyncThunk(
  'certificat/create',
  async (data: CreateCertificatData, { rejectWithValue }) => {
    try {
      return await certificatApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création du certificat');
    }
  }
);

export const updateCertificat = createAsyncThunk(
  'certificat/update',
  async ({ id, data }: { id: string; data: UpdateCertificatData }, { rejectWithValue }) => {
    try {
      return await certificatApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour du certificat');
    }
  }
);

export const deleteCertificat = createAsyncThunk(
  'certificat/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await certificatApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression du certificat');
    }
  }
);

export const updateCertificatStatut = createAsyncThunk(
  'certificat/updateStatut',
  async ({ id, statut, commentaire }: { id: string; statut: 'Vérifié' | 'Rejeté'; commentaire?: string }, { rejectWithValue }) => {
    try {
      return await certificatApi.updateStatut(id, statut, commentaire);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour du statut');
    }
  }
);

export const downloadCertificatFile = createAsyncThunk(
  'certificat/downloadFile',
  async (id: string, { rejectWithValue }) => {
    try {
      const blob = await certificatApi.downloadFile(id);
      return { id, blob };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du téléchargement');
    }
  }
);

export const fetchCertificatStats = createAsyncThunk(
  'certificat/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      return await certificatApi.getStats();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des statistiques');
    }
  }
);

export const validateCertificatsBatch = createAsyncThunk(
  'certificat/validateBatch',
  async ({ ids, statut, commentaire }: { ids: string[]; statut: 'Vérifié' | 'Rejeté'; commentaire?: string }, { rejectWithValue }) => {
    try {
      await certificatApi.validateBatch(ids, statut, commentaire);
      return { ids, statut, commentaire };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la validation en lot');
    }
  }
);

export const exportCertificats = createAsyncThunk(
  'certificat/export',
  async ({ filters, format }: { filters?: CertificatFilters; format?: 'excel' | 'pdf' }, { rejectWithValue }) => {
    try {
      const blob = await certificatApi.export(filters, format);
      return blob;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'export');
    }
  }
);

const initialState: CertificatState = {
  items: [],
  currentCertificat: null,
  stats: null,
  loading: false,
  error: null,
  uploading: false,
  downloadProgress: 0,
};

const certificatSlice = createSlice({
  name: 'certificat',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentCertificat: (state) => {
      state.currentCertificat = null;
    },
    setDownloadProgress: (state, action) => {
      state.downloadProgress = action.payload;
    },
    resetDownloadProgress: (state) => {
      state.downloadProgress = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all certificats
      .addCase(fetchCertificats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCertificats.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCertificats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch certificats by etudiant
      .addCase(fetchCertificatsByEtudiant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCertificatsByEtudiant.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCertificatsByEtudiant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch certificat by ID
      .addCase(fetchCertificatById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCertificatById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCertificat = action.payload;
      })
      .addCase(fetchCertificatById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create certificat
      .addCase(createCertificat.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(createCertificat.fulfilled, (state, action) => {
        state.uploading = false;
        state.items.push(action.payload);
      })
      .addCase(createCertificat.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload as string;
      })
      // Update certificat
      .addCase(updateCertificat.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(updateCertificat.fulfilled, (state, action) => {
        state.uploading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentCertificat?.id === action.payload.id) {
          state.currentCertificat = action.payload;
        }
      })
      .addCase(updateCertificat.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload as string;
      })
      // Delete certificat
      .addCase(deleteCertificat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCertificat.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentCertificat?.id === action.payload) {
          state.currentCertificat = null;
        }
      })
      .addCase(deleteCertificat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update statut
      .addCase(updateCertificatStatut.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCertificatStatut.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentCertificat?.id === action.payload.id) {
          state.currentCertificat = action.payload;
        }
      })
      .addCase(updateCertificatStatut.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Download file
      .addCase(downloadCertificatFile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(downloadCertificatFile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(downloadCertificatFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch stats
      .addCase(fetchCertificatStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCertificatStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchCertificatStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Validate batch
      .addCase(validateCertificatsBatch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(validateCertificatsBatch.fulfilled, (state, action) => {
        state.loading = false;
        const { ids, statut, commentaire } = action.payload;
        state.items = state.items.map(item => 
          ids.includes(item.id) 
            ? { ...item, statut, commentaire_admin: commentaire }
            : item
        );
      })
      .addCase(validateCertificatsBatch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Export
      .addCase(exportCertificats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(exportCertificats.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(exportCertificats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { 
  clearError, 
  clearCurrentCertificat, 
  setDownloadProgress, 
  resetDownloadProgress 
} = certificatSlice.actions;

export default certificatSlice.reducer;