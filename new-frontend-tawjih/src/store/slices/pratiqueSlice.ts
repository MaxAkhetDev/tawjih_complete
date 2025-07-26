import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface LoisirData {
  id: string;
  etudiantId: string;
  nom: string;
  type: string;
  niveau: string;
  duree: string;
  description: string;
}

const mockLoisirs = [
  {
    id: '1',
    etudiantId: '1',
    nom: 'Football',
    type: 'Sport',
    niveau: 'Amateur',
    duree: '8 ans',
    description: 'Joueur dans l\'équipe locale'
  },
  {
    id: '2',
    etudiantId: '1',
    nom: 'Guitare',
    type: 'Musique',
    niveau: 'Intermédiaire',
    duree: '3 ans',
    description: 'Cours particuliers et pratique en groupe'
  },
  {
    id: '3',
    etudiantId: '1',
    nom: 'Photographie',
    type: 'Art',
    niveau: 'Débutant',
    duree: '1 an',
    description: 'Passion pour la photographie de nature'
  }
];

export const fetchLoisirs = createAsyncThunk('pratique/fetchAll', async () => {
  await mockApi.fetchAll('loisirs');
  return mockLoisirs;
});

export const createLoisir = createAsyncThunk('pratique/create', async (data: LoisirData) => {
  await mockApi.create('loisirs', data);
  return { ...data, id: Date.now().toString() };
});

export const updateLoisir = createAsyncThunk('pratique/update', async ({ id, data }: { id: string; data: LoisirData }) => {
  await mockApi.update('loisirs', id, data);
  return { ...data, id };
});

export const deleteLoisir = createAsyncThunk('pratique/delete', async (id: string) => {
  await mockApi.delete('loisirs', id);
  return id;
});

const pratiqueSlice = createSlice({
  name: 'pratique',
  initialState: {
    items: mockLoisirs,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoisirs.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createLoisir.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateLoisir.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteLoisir.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default pratiqueSlice.reducer;