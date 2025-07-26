import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface TuteurData {
  id: string;
  nom: string;
  prenom: string;
  profession: string;
  telephone: string;
  email: string;
  adresse: string;
  etudiantId: string;
}

const mockTuteurs = [
  {
    id: '1',
    nom: 'El Fassi',
    prenom: 'Omar',
    profession: 'Avocat',
    telephone: '0612345678',
    email: 'omar.elfassi@email.com',
    adresse: '123 Rue Mohammed V, Rabat',
    etudiantId: '1'
  }
];

export const fetchTuteurs = createAsyncThunk('tuteur/fetchAll', async () => {
  await mockApi.fetchAll('tuteurs');
  return mockTuteurs;
});

export const createTuteur = createAsyncThunk('tuteur/create', async (data: TuteurData) => {
  await mockApi.create('tuteurs', data);
  return { ...data, id: Date.now().toString() };
});

export const updateTuteur = createAsyncThunk('tuteur/update', async ({ id, data }: { id: string; data: TuteurData }) => {
  await mockApi.update('tuteurs', id, data);
  return { ...data, id };
});

export const deleteTuteur = createAsyncThunk('tuteur/delete', async (id: string) => {
  await mockApi.delete('tuteurs', id);
  return id;
});

const tuteurSlice = createSlice({
  name: 'tuteur',
  initialState: {
    items: mockTuteurs,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTuteurs.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createTuteur.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTuteur.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteTuteur.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default tuteurSlice.reducer;