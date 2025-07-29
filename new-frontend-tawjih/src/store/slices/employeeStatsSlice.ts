import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  employeeStatsApi, 
  EmployeeStats, 
  EmployeeDetailedStats, 
  PerformanceMonth, 
  StatsFilters 
} from '../../services/employeeStatsApi';

interface EmployeeStatsState {
  data: EmployeeStats | null;
  detailedStats: EmployeeDetailedStats | null;
  monthlyPerformance: PerformanceMonth[];
  teamRanking: {
    rang: number;
    total_employes: number;
    points: number;
    meilleur_points: number;
    progression: number;
  } | null;
  objectives: {
    objectifs_mensuels: {
      candidatures_cible: number;
      candidatures_actuel: number;
      taux_acceptation_cible: number;
      taux_acceptation_actuel: number;
      temps_traitement_cible: number;
      temps_traitement_actuel: number;
    };
    progression_carriere: {
      niveau_actuel: string;
      points_actuels: number;
      points_niveau_suivant: number;
      competences_requises: string[];
    };
  } | null;
  recentActivities: {
    id: string;
    type: 'candidature' | 'document' | 'message' | 'evaluation';
    action: string;
    description: string;
    etudiant_nom?: string;
    universite_nom?: string;
    date: string;
    statut?: string;
  }[];
  performanceNotifications: {
    id: string;
    type: 'objectif_atteint' | 'retard_traitement' | 'nouveau_niveau' | 'feedback_recu';
    titre: string;
    message: string;
    date: string;
    lu: boolean;
    priorite: 'low' | 'medium' | 'high';
  }[];
  dashboardPreferences: {
    widgets_visibles: string[];
    ordre_widgets: string[];
    theme: 'light' | 'dark';
    notifications_actives: boolean;
  } | null;
  loading: boolean;
  error: string | null;
  loadingDetailed: boolean;
  loadingActivities: boolean;
}

// Actions asynchrones
export const fetchEmployeeStats = createAsyncThunk(
  'employeeStats/fetchAll',
  async ({ filters }: { filters?: StatsFilters } = {}, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getMyStats(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des statistiques');
    }
  }
);

export const fetchDetailedStats = createAsyncThunk(
  'employeeStats/fetchDetailed',
  async ({ filters }: { filters?: StatsFilters } = {}, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getMyDetailedStats(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des statistiques détaillées');
    }
  }
);

export const fetchMonthlyPerformance = createAsyncThunk(
  'employeeStats/fetchMonthlyPerformance',
  async ({ year }: { year?: number } = {}, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getMonthlyPerformance(year);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des performances mensuelles');
    }
  }
);

export const fetchTeamRanking = createAsyncThunk(
  'employeeStats/fetchTeamRanking',
  async ({ periode }: { periode?: 'month' | 'quarter' | 'year' } = {}, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getTeamRanking(periode);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération du classement');
    }
  }
);

export const fetchObjectives = createAsyncThunk(
  'employeeStats/fetchObjectives',
  async (_, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getObjectives();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des objectifs');
    }
  }
);

export const fetchRecentActivities = createAsyncThunk(
  'employeeStats/fetchRecentActivities',
  async (limit: number = 10, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getRecentActivities(limit);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des activités récentes');
    }
  }
);

export const fetchPerformanceNotifications = createAsyncThunk(
  'employeeStats/fetchPerformanceNotifications',
  async (_, { rejectWithValue }) => {
    try {
      return await employeeStatsApi.getPerformanceNotifications();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des notifications');
    }
  }
);

export const updateDashboardPreferences = createAsyncThunk(
  'employeeStats/updateDashboardPreferences',
  async (preferences: {
    widgets_visibles: string[];
    ordre_widgets: string[];
    theme: 'light' | 'dark';
    notifications_actives: boolean;
  }, { rejectWithValue }) => {
    try {
      await employeeStatsApi.updateDashboardPreferences(preferences);
      return preferences;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour des préférences');
    }
  }
);

export const exportEmployeeStats = createAsyncThunk(
  'employeeStats/export',
  async ({ 
    filters, 
    format, 
    type 
  }: { 
    filters?: StatsFilters; 
    format?: 'excel' | 'pdf'; 
    type?: 'summary' | 'detailed' 
  }, { rejectWithValue }) => {
    try {
      const blob = await employeeStatsApi.exportStats(filters, format, type);
      return blob;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'export');
    }
  }
);

const initialState: EmployeeStatsState = {
  data: null,
  detailedStats: null,
  monthlyPerformance: [],
  teamRanking: null,
  objectives: null,
  recentActivities: [],
  performanceNotifications: [],
  dashboardPreferences: null,
  loading: false,
  error: null,
  loadingDetailed: false,
  loadingActivities: false,
};

const employeeStatsSlice = createSlice({
  name: 'employeeStats',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    markNotificationAsRead: (state, action) => {
      const notification = state.performanceNotifications.find(n => n.id === action.payload);
      if (notification) {
        notification.lu = true;
      }
    },
    clearNotifications: (state) => {
      state.performanceNotifications = [];
    },
    updatePreferencesLocally: (state, action) => {
      state.dashboardPreferences = { ...state.dashboardPreferences, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch employee stats
      .addCase(fetchEmployeeStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeStats.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployeeStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch detailed stats
      .addCase(fetchDetailedStats.pending, (state) => {
        state.loadingDetailed = true;
        state.error = null;
      })
      .addCase(fetchDetailedStats.fulfilled, (state, action) => {
        state.loadingDetailed = false;
        state.detailedStats = action.payload;
      })
      .addCase(fetchDetailedStats.rejected, (state, action) => {
        state.loadingDetailed = false;
        state.error = action.payload as string;
      })
      // Fetch monthly performance
      .addCase(fetchMonthlyPerformance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMonthlyPerformance.fulfilled, (state, action) => {
        state.loading = false;
        state.monthlyPerformance = action.payload;
      })
      .addCase(fetchMonthlyPerformance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch team ranking
      .addCase(fetchTeamRanking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeamRanking.fulfilled, (state, action) => {
        state.loading = false;
        state.teamRanking = action.payload;
      })
      .addCase(fetchTeamRanking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch objectives
      .addCase(fetchObjectives.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchObjectives.fulfilled, (state, action) => {
        state.loading = false;
        state.objectives = action.payload;
      })
      .addCase(fetchObjectives.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch recent activities
      .addCase(fetchRecentActivities.pending, (state) => {
        state.loadingActivities = true;
        state.error = null;
      })
      .addCase(fetchRecentActivities.fulfilled, (state, action) => {
        state.loadingActivities = false;
        state.recentActivities = action.payload;
      })
      .addCase(fetchRecentActivities.rejected, (state, action) => {
        state.loadingActivities = false;
        state.error = action.payload as string;
      })
      // Fetch performance notifications
      .addCase(fetchPerformanceNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPerformanceNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.performanceNotifications = action.payload;
      })
      .addCase(fetchPerformanceNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update dashboard preferences
      .addCase(updateDashboardPreferences.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDashboardPreferences.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboardPreferences = action.payload;
      })
      .addCase(updateDashboardPreferences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Export stats
      .addCase(exportEmployeeStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(exportEmployeeStats.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(exportEmployeeStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { 
  clearError, 
  markNotificationAsRead, 
  clearNotifications,
  updatePreferencesLocally 
} = employeeStatsSlice.actions;

export default employeeStatsSlice.reducer;