import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface PaiementData {
  id: string;
  etudiantId: string;
  montant: number;
  date: string;
  statut: string;
  methode: string;
  reference: string;
  facture: string;
  description: string;
}

const mockPaiements = [
  {
    id: '1',
    etudiantId: '1',
    montant: 499,
    date: '2024-01-01',
    statut: 'Payé',
    methode: 'Carte bancaire',
    reference: 'PAY_001_2024',
    facture: 'facture_001.pdf',
    description: 'Abonnement Premium - 1 an'
  },
  {
    id: '2',
    etudiantId: '1',
    montant: 50,
    date: '2023-12-15',
    statut: 'Payé',
    methode: 'Virement bancaire',
    reference: 'PAY_002_2023',
    facture: 'facture_002.pdf',
    description: 'Frais de dossier'
  },
  {
    id: '3',
    etudiantId: '1',
    montant: 299,
    date: '2023-01-01',
    statut: 'Remboursé',
    methode: 'Carte bancaire',
    reference: 'PAY_003_2023',
    facture: 'facture_003.pdf',
    description: 'Abonnement Basique - Remboursé'
  }
];

export const fetchPaiements = createAsyncThunk('paiement/fetchAll', async () => {
  await mockApi.fetchAll('paiements');
  return mockPaiements;
});

export const createPaiement = createAsyncThunk('paiement/create', async (data:PaiementData) => {
  await mockApi.create('paiements', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0],
    statut: 'En attente',
    reference: `PAY_${Date.now()}`
  };
});

const paiementSlice = createSlice({
  name: 'paiement',
  initialState: {
    items: mockPaiements,
    loading: false,
    error: null
  },
  reducers: {
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const paiement = state.items.find(item => item.id === id);
      if (paiement) {
        paiement.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPaiements.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createPaiement.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  }
});

export const { updateStatut } = paiementSlice.actions;
export default paiementSlice.reducer;