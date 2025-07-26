import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockStatistiques = {
  generalStats: {
    totalEtudiants: 1248,
    totalCandidatures: 3567,
    totalInscriptions: 892,
    tauxReussite: 78.5
  },
  monthlyStats: [
    { mois: 'Jan', etudiants: 185, candidatures: 542, inscriptions: 134 },
    { mois: 'Feb', etudiants: 198, candidatures: 587, inscriptions: 156 },
    { mois: 'Mar', etudiants: 224, candidatures: 623, inscriptions: 178 },
    { mois: 'Apr', etudiants: 256, candidatures: 698, inscriptions: 198 },
    { mois: 'May', etudiants: 289, candidatures: 734, inscriptions: 221 },
    { mois: 'Jun', etudiants: 312, candidatures: 789, inscriptions: 245 }
  ],
  universiteStats: [
    { nom: 'Mohammed V', etudiants: 324, candidatures: 856 },
    { nom: 'Al Akhawayn', etudiants: 287, candidatures: 743 },
    { nom: 'Hassan II', etudiants: 256, candidatures: 692 },
    { nom: 'Cadi Ayyad', etudiants: 198, candidatures: 534 }
  ],
  revenueStats: [
    { mois: 'Jan', revenue: 89500 },
    { mois: 'Feb', revenue: 95200 },
    { mois: 'Mar', revenue: 103800 },
    { mois: 'Apr', revenue: 112300 },
    { mois: 'May', revenue: 118900 },
    { mois: 'Jun', revenue: 125600 }
  ]
};

export const fetchStatistiques = createAsyncThunk('statistique/fetchAll', async () => {
  await mockApi.fetchAll('statistiques');
  return mockStatistiques;
});

const statistiqueSlice = createSlice({
  name: 'statistique',
  initialState: {
    data: mockStatistiques,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatistiques.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      });
  }
});

export default statistiqueSlice.reducer;