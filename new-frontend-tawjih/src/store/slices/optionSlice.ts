import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { optionApi, Option, CreateOptionData, UpdateOptionData, OptionStats } from '../../services/optionApi';

type OptionFilters = {
  [key: string]: any;
};
interface OptionState {
  items: Option[];
  currentOption: Option | null;
  recommendations: {
    options: Option[];
    score_compatibilite: number;
    criteres_match: string[];
  }[];
  comparison: {
    options: Option[];
    comparison: {
      duree: { min: number; max: number; moyenne: number };
      frais: { min: number; max: number; moyenne: number };
      capacite: { min: number; max: number; total: number };
      langues: string[];
      prerequis_communs: string[];
      debouches_communs: string[];
    };
  } | null;
  stats: OptionStats | null;
  availability: {
    [optionId: string]: {
      places_totales: number;
      places_prises: number;
      places_disponibles: number;
      candidatures_en_attente: number;
      taux_remplissage: number;
    };
  };
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  } | null;
  loading: boolean;
  error: string | null;
  loadingRecommendations: boolean;
  loadingComparison: boolean;
  loadingStats: boolean;
}

// Actions asynchrones
export const fetchOptions = createAsyncThunk(
  'option/fetchAll',
  async ({ filters }: { filters?: OptionFilters } = {}, { rejectWithValue }) => {
    try {
      return await optionApi.fetchAll({ ...(filters || {}), query: (filters && filters.query) || '' });
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des options');
    }
  }
);

export const fetchOptionById = createAsyncThunk(
  'option/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await optionApi.fetchById(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération de l\'option');
    }
  }
);

export const fetchOptionsByUniversite = createAsyncThunk(
  'option/fetchByUniversite',
  async ({ universiteId, filters }: { universiteId: string; filters?: Omit<OptionFilters, 'universite_id'> }, { rejectWithValue }) => {
    try {
      // Utilise fetchAll avec universiteId comme filtre
      return await optionApi.fetchAll({ ...filters, universite_id: universiteId, query: (filters && filters.query) || '' });
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des options');
    }
  }
);

export const fetchOptionsByBranche = createAsyncThunk(
  'option/fetchByBranche',
  async ({ brancheId, filters }: { brancheId: string; filters?: Omit<OptionFilters, 'branche_id'> }, { rejectWithValue }) => {
    try {
      return await optionApi.fetchByBranche(brancheId, filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des options');
    }
  }
);

export const searchOptions = createAsyncThunk(
  'option/search',
  async ({ query, filters }: { query: string; filters?: OptionFilters }, { rejectWithValue }) => {
    try {
      return await optionApi.fetchAll({ ...filters, query });
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la recherche d\'options');
    }
  }
);

export const fetchOptionRecommendations = createAsyncThunk(
  'option/fetchRecommendations',
  async ({ etudiantId }: { etudiantId?: string } = {}, { rejectWithValue }) => {
    try {
      return await optionApi.getRecommendations(etudiantId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des recommandations');
    }
  }
);

export const compareOptions = createAsyncThunk(
  'option/compare',
  async (optionIds: string[], { rejectWithValue }) => {
    try {
      return await optionApi.compare(optionIds);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la comparaison des options');
    }
  }
);

export const createOption = createAsyncThunk(
  'option/create',
  async (data: CreateOptionData, { rejectWithValue }) => {
    try {
      return await optionApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création de l\'option');
    }
  }
);

export const updateOption = createAsyncThunk(
  'option/update',
  async ({ id, data }: { id: string; data: UpdateOptionData }, { rejectWithValue }) => {
    try {
      return await optionApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour de l\'option');
    }
  }
);

export const deleteOption = createAsyncThunk(
  'option/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await optionApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression de l\'option');
    }
  }
);

export const fetchOptionStats = createAsyncThunk(
  'option/fetchStats',
  async ({ filters }: { filters?: OptionFilters } = {}, { rejectWithValue }) => {
    try {
      return await optionApi.getStats(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des statistiques');
    }
  }
);

export const checkOptionAvailability = createAsyncThunk(
  'option/checkAvailability',
  async (optionId: string, { rejectWithValue }) => {
    try {
      const availability = await optionApi.checkAvailability(optionId);
      return { optionId, availability };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la vérification de la disponibilité');
    }
  }
);

export const duplicateOption = createAsyncThunk(
  'option/duplicate',
  async ({ optionId, newName }: { optionId: string; newName?: string }, { rejectWithValue }) => {
    try {
      return await optionApi.duplicate(optionId, newName);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la duplication de l\'option');
    }
  }
);

export const toggleOptionArchive = createAsyncThunk(
  'option/toggleArchive',
  async (optionId: string, { rejectWithValue }) => {
    try {
      return await optionApi.toggleArchive(optionId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'archivage/désarchivage');
    }
  }
);

export const exportOptions = createAsyncThunk(
  'option/export',
  async ({ filters, format }: { filters?: OptionFilters; format?: 'excel' | 'pdf' | 'csv' }, { rejectWithValue }) => {
    try {
      const blob = await optionApi.export(filters, format);
      return blob;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'export');
    }
  }
);

export const importOptions = createAsyncThunk(
  'option/import',
  async (file: File, { rejectWithValue }) => {
    try {
      return await optionApi.import(file);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'import');
    }
  }
);

const initialState: OptionState = {
  items: [],
  currentOption: null,
  recommendations: [],
  comparison: null,
  stats: null,
  availability: {},
  pagination: null,
  loading: false,
  error: null,
  loadingRecommendations: false,
  loadingComparison: false,
  loadingStats: false,
};

const optionSlice = createSlice({
  name: 'option',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentOption: (state) => {
      state.currentOption = null;
    },
    clearComparison: (state) => {
      state.comparison = null;
    },
    clearRecommendations: (state) => {
      state.recommendations = [];
    },
    updateOptionLocally: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates };
      }
      if (state.currentOption?.id === id) {
        state.currentOption = { ...state.currentOption, ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all options
      .addCase(fetchOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination || null;
      })
      .addCase(fetchOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch option by ID
      .addCase(fetchOptionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOption = action.payload;
      })
      .addCase(fetchOptionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch options by université
      .addCase(fetchOptionsByUniversite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptionsByUniversite.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination || null;
      })
      .addCase(fetchOptionsByUniversite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch options by branche
      .addCase(fetchOptionsByBranche.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptionsByBranche.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchOptionsByBranche.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Search options
      .addCase(searchOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchOptions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination || null;
      })
      .addCase(searchOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch recommendations
      .addCase(fetchOptionRecommendations.pending, (state) => {
        state.loadingRecommendations = true;
        state.error = null;
      })
      .addCase(fetchOptionRecommendations.fulfilled, (state, action) => {
        state.loadingRecommendations = false;
        state.recommendations = action.payload;
      })
      .addCase(fetchOptionRecommendations.rejected, (state, action) => {
        state.loadingRecommendations = false;
        state.error = action.payload as string;
      })
      // Compare options
      .addCase(compareOptions.pending, (state) => {
        state.loadingComparison = true;
        state.error = null;
      })
      .addCase(compareOptions.fulfilled, (state, action) => {
        state.loadingComparison = false;
        state.comparison = action.payload;
      })
      .addCase(compareOptions.rejected, (state, action) => {
        state.loadingComparison = false;
        state.error = action.payload as string;
      })
      // Create option
      .addCase(createOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOption.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update option
      .addCase(updateOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOption.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentOption?.id === action.payload.id) {
          state.currentOption = action.payload;
        }
      })
      .addCase(updateOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete option
      .addCase(deleteOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOption.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentOption?.id === action.payload) {
          state.currentOption = null;
        }
      })
      .addCase(deleteOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch stats
      .addCase(fetchOptionStats.pending, (state) => {
        state.loadingStats = true;
        state.error = null;
      })
      .addCase(fetchOptionStats.fulfilled, (state, action) => {
        state.loadingStats = false;
        state.stats = action.payload;
      })
      .addCase(fetchOptionStats.rejected, (state, action) => {
        state.loadingStats = false;
        state.error = action.payload as string;
      })
      // Check availability
      .addCase(checkOptionAvailability.pending, (state) => {
        state.error = null;
      })
      .addCase(checkOptionAvailability.fulfilled, (state, action) => {
        const { optionId, availability } = action.payload;
        state.availability[optionId] = availability;
      })
      .addCase(checkOptionAvailability.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Duplicate option
      .addCase(duplicateOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(duplicateOption.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(duplicateOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Toggle archive
      .addCase(toggleOptionArchive.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleOptionArchive.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentOption?.id === action.payload.id) {
          state.currentOption = action.payload;
        }
      })
      .addCase(toggleOptionArchive.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Export options
      .addCase(exportOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(exportOptions.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(exportOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Import options
      .addCase(importOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(importOptions.fulfilled, (state) => {
        state.loading = false;
        // Refresh list after import
      })
      .addCase(importOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { 
  clearError, 
  clearCurrentOption, 
  clearComparison, 
  clearRecommendations,
  updateOptionLocally 
} = optionSlice.actions;

export default optionSlice.reducer;