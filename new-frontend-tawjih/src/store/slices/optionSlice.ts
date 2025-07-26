import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockOptions = [
  {
    id: '1',
    nom: 'Médecine',
    universiteId: '1',
    brancheId: '1',
    duree: 7,
    diplome: 'Doctorat en Médecine',
    prerequis: ['Bac Sciences Math', 'Note minimum 16/20'],
    description: 'Formation médicale complète'
  },
  {
    id: '2',
    nom: 'Génie Informatique',
    universiteId: '2',
    brancheId: '1',
    duree: 5,
    diplome: 'Ingénieur en Informatique',
    prerequis: ['Bac Sciences Math', 'Note minimum 14/20'],
    description: 'Formation en développement logiciel et systèmes'
  },
  {
    id: '3',
    nom: 'Sciences Économiques',
    universiteId: '3',
    brancheId: '4',
    duree: 3,
    diplome: 'Licence en Économie',
    prerequis: ['Bac SEG', 'Note minimum 12/20'],
    description: 'Formation en analyse économique'
  }
];

export const fetchOptions = createAsyncThunk('option/fetchAll', async () => {
  await mockApi.fetchAll('options');
  return mockOptions;
});

const optionSlice = createSlice({
  name: 'option',
  initialState: {
    items: mockOptions,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOptions.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  }
});

export default optionSlice.reducer;