import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockEmployeeStats = {
  totalEtudiants: 248,
  candidaturesEnAttente: 32,
  documentsAReviser: 15,
  messagesPendants: 8,
  performanceStats: [
    { mois: 'Jan', candidatures: 45, acceptations: 28 },
    { mois: 'Feb', candidatures: 52, acceptations: 31 },
    { mois: 'Mar', candidatures: 38, acceptations: 25 },
    { mois: 'Apr', candidatures: 61, acceptations: 42 },
    { mois: 'May', candidatures: 48, acceptations: 35 },
    { mois: 'Jun', candidatures: 55, acceptations: 38 }
  ],
  topUniversites: [
    { nom: 'Mohammed V', candidatures: 78 },
    { nom: 'Al Akhawayn', candidatures: 65 },
    { nom: 'Hassan II', candidatures: 52 },
    { nom: 'Cadi Ayyad', candidatures: 43 }
  ]
};

export const fetchEmployeeStats = createAsyncThunk('employeeStats/fetchAll', async () => {
  await mockApi.fetchAll('employee-stats');
  return mockEmployeeStats;
});

const employeeStatsSlice = createSlice({
  name: 'employeeStats',
  initialState: {
    data: mockEmployeeStats,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployeeStats.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      });
  }
});

export default employeeStatsSlice.reducer;