import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockAbonnements = [
  {
    id: '1',
    etudiantId: '1',
    offreId: '2',
    dateDebut: '2024-01-01',
    dateFin: '2024-12-31',
    statut: 'Actif',
    montant: 499,
    methodePaiement: 'Carte bancaire'
  }
];

export const fetchAbonnements = createAsyncThunk('abonnement/fetchAll', async () => {
  await mockApi.fetchAll('abonnements');
  return mockAbonnements;
});

export const createAbonnement = createAsyncThunk('abonnement/create', async (data) => {
  await mockApi.create('abonnements', data);
  const dateDebut = new Date();
  const dateFin = new Date(dateDebut);
  dateFin.setFullYear(dateFin.getFullYear() + 1);
  
  return { 
    ...data, 
    id: Date.now().toString(),
    dateDebut: dateDebut.toISOString().split('T')[0],
    dateFin: dateFin.toISOString().split('T')[0],
    statut: 'Actif'
  };
});

const abonnementSlice = createSlice({
  name: 'abonnement',
  initialState: {
    items: mockAbonnements,
    loading: false,
    error: null,
    currentAbonnement: mockAbonnements[0]
  },
  reducers: {
    setCurrentAbonnement: (state, action) => {
      state.currentAbonnement = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAbonnements.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createAbonnement.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.currentAbonnement = action.payload;
      });
  }
});

export const { setCurrentAbonnement } = abonnementSlice.actions;
export default abonnementSlice.reducer;