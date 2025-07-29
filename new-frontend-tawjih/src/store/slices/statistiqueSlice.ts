import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { statistiqueApi, StatistiquesData, GeneralStats, MonthlyStats, UniversiteStats, RevenueStats } from '../../services/statistiqueApi';

interface StatistiqueState {
  data: StatistiquesData | null;
  generalStats: GeneralStats | null;
  monthlyStats: MonthlyStats[];
  universiteStats: UniversiteStats[];
  revenueStats: RevenueStats[];
  dashboardStats: {
    totalUsers: number;
    activeSubscriptions: number;
    monthlyRevenue: number;
    recentApplications: number;
  } | null;
  loading: boolean;
  error: string | null;
}

const initialState: StatistiqueState = {
  data: null,
  generalStats: null,
  monthlyStats: [],
  universiteStats: [],
  revenueStats: [],
  dashboardStats: null,
  loading: false,
  error: null
};

export const fetchStatistiques = createAsyncThunk('statistique/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques');
  }
});

export const fetchGeneralStats = createAsyncThunk('statistique/fetchGeneral', async (_, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchGeneralStats();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques générales');
  }
});

export const fetchMonthlyStats = createAsyncThunk('statistique/fetchMonthly', async (year: number | undefined, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchMonthlyStats(year);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques mensuelles');
  }
});

export const fetchUniversiteStats = createAsyncThunk('statistique/fetchUniversite', async (_, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchUniversiteStats();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques des universités');
  }
});

export const fetchRevenueStats = createAsyncThunk('statistique/fetchRevenue', async (year: number | undefined, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchRevenueStats(year);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques de revenus');
  }
});

export const fetchDashboardStats = createAsyncThunk('statistique/fetchDashboard', async (_, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchDashboardStats();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du tableau de bord');
  }
});

export const fetchStatsByDateRange = createAsyncThunk('statistique/fetchByDateRange', async ({ startDate, endDate }: { startDate: string, endDate: string }, { rejectWithValue }) => {
  try {
    return await statistiqueApi.fetchByDateRange(startDate, endDate);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques par période');
  }
});

const statistiqueSlice = createSlice({
  name: 'statistique',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetStats: (state) => {
      state.data = null;
      state.generalStats = null;
      state.monthlyStats = [];
      state.universiteStats = [];
      state.revenueStats = [];
      state.dashboardStats = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all statistics
      .addCase(fetchStatistiques.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatistiques.fulfilled, (state, action) => {
        state.data = action.payload;
        state.generalStats = action.payload.generalStats;
        state.monthlyStats = action.payload.monthlyStats;
        state.universiteStats = action.payload.universiteStats;
        state.revenueStats = action.payload.revenueStats;
        state.loading = false;
      })
      .addCase(fetchStatistiques.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch general stats
      .addCase(fetchGeneralStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGeneralStats.fulfilled, (state, action) => {
        state.generalStats = action.payload;
        state.loading = false;
      })
      .addCase(fetchGeneralStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch monthly stats
      .addCase(fetchMonthlyStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMonthlyStats.fulfilled, (state, action) => {
        state.monthlyStats = action.payload;
        state.loading = false;
      })
      .addCase(fetchMonthlyStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch universite stats
      .addCase(fetchUniversiteStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUniversiteStats.fulfilled, (state, action) => {
        state.universiteStats = action.payload;
        state.loading = false;
      })
      .addCase(fetchUniversiteStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch revenue stats
      .addCase(fetchRevenueStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRevenueStats.fulfilled, (state, action) => {
        state.revenueStats = action.payload;
        state.loading = false;
      })
      .addCase(fetchRevenueStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch dashboard stats
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.dashboardStats = action.payload;
        state.loading = false;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch stats by date range
      .addCase(fetchStatsByDateRange.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatsByDateRange.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchStatsByDateRange.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { clearError, resetStats } = statistiqueSlice.actions;
export default statistiqueSlice.reducer;