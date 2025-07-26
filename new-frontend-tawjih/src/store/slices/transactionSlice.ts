import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface TransactionData {
  id: string;
  etudiantId: string;
  etudiantNom: string;
  montant: number;
  type: string;
  statut: string;
  date: string;
  reference: string;
  methodePaiement: string;
}

const mockTransactions = [
  {
    id: '1',
    etudiantId: '1',
    etudiantNom: 'Ahmed Bennani',
    montant: 499,
    type: 'Abonnement',
    statut: 'Complétée',
    date: '2024-01-15T10:30:00',
    reference: 'TXN_001_2024',
    methodePaiement: 'Carte bancaire'
  },
  {
    id: '2',
    etudiantId: '2',
    etudiantNom: 'Fatima Alami',
    montant: 299,
    type: 'Abonnement',
    statut: 'En attente',
    date: '2024-01-20T14:15:00',
    reference: 'TXN_002_2024',
    methodePaiement: 'Virement bancaire'
  },
  {
    id: '3',
    etudiantId: '1',
    etudiantNom: 'Ahmed Bennani',
    montant: -50,
    type: 'Remboursement',
    statut: 'Complétée',
    date: '2024-01-10T09:45:00',
    reference: 'REF_001_2024',
    methodePaiement: 'Carte bancaire'
  }
];

export const fetchTransactions = createAsyncThunk('transaction/fetchAll', async () => {
  await mockApi.fetchAll('transactions');
  return mockTransactions;
});

export const createTransaction = createAsyncThunk('transaction/create', async (data: TransactionData) => {
  await mockApi.create('transactions', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    date: new Date().toISOString(),
    reference: `TXN_${Date.now()}`,
    statut: 'En attente'
  };
});

const transactionSlice = createSlice({
  name: 'transaction',
  initialState: {
    items: mockTransactions,
    loading: false,
    error: null,
    filters: {
      statut: '',
      type: '',
      dateDebut: '',
      dateFin: ''
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const transaction = state.items.find(item => item.id === id);
      if (transaction) {
        transaction.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  }
});

export const { setFilters, updateStatut } = transactionSlice.actions;
export default transactionSlice.reducer;