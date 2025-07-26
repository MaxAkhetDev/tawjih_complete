import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockBaccalaureats = [
  {
    id: '1',
    etudiantId: '1',
    serie: 'Sciences Mathématiques',
    mention: 'Bien',
    moyenne: 14.5,
    annee: 2022,
    etablissement: 'Lycée Mohammed V',
    ville: 'Casablanca'
  }
];

export const fetchBaccalaureats = createAsyncThunk('baccalaureat/fetchAll', async () => {
  await mockApi.fetchAll('baccalaureats');
  return mockBaccalaureats;
});

export const createBaccalaureat = createAsyncThunk('baccalaureat/create', async (data) => {
  await mockApi.create('baccalaureats', data);
  return { ...data, id: Date.now().toString() };
});

export const updateBaccalaureat = createAsyncThunk('baccalaureat/update', async ({ id, data }) => {
  await mockApi.update('baccalaureats', id, data);
  return { ...data, id };
});

const baccalaureatSlice = createSlice({
  name: 'baccalaureat',
  initialState: {
    items: mockBaccalaureats,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBaccalaureats.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createBaccalaureat.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateBaccalaureat.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  }
});

export default baccalaureatSlice.reducer;