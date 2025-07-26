import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockBranches = [
  { id: '1', nom: 'Sciences Mathématiques', code: 'SM', description: 'Mathématiques, Physique, Chimie' },
  { id: '2', nom: 'Sciences Physiques', code: 'SP', description: 'Physique, Chimie, Mathématiques' },
  { id: '3', nom: 'Sciences de la Vie et de la Terre', code: 'SVT', description: 'Biologie, Géologie' },
  { id: '4', nom: 'Sciences Économiques et Gestion', code: 'SEG', description: 'Économie, Comptabilité, Management' },
  { id: '5', nom: 'Lettres et Sciences Humaines', code: 'LSH', description: 'Littérature, Histoire, Géographie' }
];

export const fetchBranches = createAsyncThunk('branche/fetchAll', async () => {
  await mockApi.fetchAll('branches');
  return mockBranches;
});

const brancheSlice = createSlice({
  name: 'branche',
  initialState: {
    items: mockBranches,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  }
});

export default brancheSlice.reducer;