import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockVilles = [
  { id: '1', nom: 'Casablanca', region: 'Casablanca-Settat', population: 3359818 },
  { id: '2', nom: 'Rabat', region: 'Rabat-Salé-Kénitra', population: 577827 },
  { id: '3', nom: 'Marrakech', region: 'Marrakech-Safi', population: 928850 },
  { id: '4', nom: 'Fès', region: 'Fès-Meknès', population: 1112072 },
  { id: '5', nom: 'Tanger', region: 'Tanger-Tétouan-Al Hoceïma', population: 947952 }
];

export const fetchVilles = createAsyncThunk('ville/fetchAll', async () => {
  await mockApi.fetchAll('villes');
  return mockVilles;
});

const villeSlice = createSlice({
  name: 'ville',
  initialState: {
    items: mockVilles,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVilles.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  }
});

export default villeSlice.reducer;