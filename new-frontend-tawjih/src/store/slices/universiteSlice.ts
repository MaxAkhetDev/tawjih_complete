import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockUniversites = [
  {
    id: '1',
    nom: 'Université Mohammed V',
    ville: 'Rabat',
    type: 'Publique',
    specialites: ['Médecine', 'Ingénierie', 'Sciences'],
    fraisInscription: 1500,
    description: 'Université publique prestigieuse du Maroc',
    image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    nom: 'Université Al Akhawayn',
    ville: 'Ifrane',
    type: 'Privée',
    specialites: ['Business', 'Informatique', 'Sciences Humaines'],
    fraisInscription: 65000,
    description: 'Université privée internationale de renommée',
    image: 'https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    nom: 'Université Hassan II',
    ville: 'Casablanca',
    type: 'Publique',
    specialites: ['Économie', 'Droit', 'Lettres'],
    fraisInscription: 2000,
    description: 'Grande université publique de Casablanca',
    image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const fetchUniversites = createAsyncThunk('universite/fetchAll', async () => {
  await mockApi.fetchAll('universites');
  return mockUniversites;
});

const universiteSlice = createSlice({
  name: 'universite',
  initialState: {
    items: mockUniversites,
    loading: false,
    error: null,
    filters: {
      ville: '',
      type: '',
      specialite: ''
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUniversites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  }
});

export const { setFilters } = universiteSlice.actions;
export default universiteSlice.reducer;