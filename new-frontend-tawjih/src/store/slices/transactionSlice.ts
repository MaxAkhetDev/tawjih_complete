import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  transactionApi, 
  Transaction, 
  CreateTransactionData, 
  RefundTransactionData, 
  TransactionFilters,
  TransactionStats 
} from '../../services/transactionApi';

interface TransactionState {
  items: Transaction[];
  currentTransaction: Transaction | null;
  stats: TransactionStats | null;
  failedTransactions: Transaction[];
  pendingTransactions: Transaction[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  } | null;
  filters: {
    statut: string;
    type: string;
    date_debut: string;
    date_fin: string;
    etudiant_id: string;
    methode_paiement: string;
    montant_min: number | null;
    montant_max: number | null;
  };
  loading: boolean;
  error: string | null;
  loadingStats: boolean;
  loadingReceipt: boolean;
  processingRefund: boolean;
}

// Actions asynchrones
export const fetchTransactions = createAsyncThunk(
  'transaction/fetchAll',
  async (filters?: TransactionFilters, { rejectWithValue }) => {
    try {
      return await transactionApi.getAll(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des transactions');
    }
  }
);

export const fetchTransactionById = createAsyncThunk(
  'transaction/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await transactionApi.getById(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération de la transaction');
    }
  }
);

export const fetchTransactionsByEtudiant = createAsyncThunk(
  'transaction/fetchByEtudiant',
  async ({ etudiantId, filters }: { etudiantId: string; filters?: Omit<TransactionFilters, 'etudiant_id'> }, { rejectWithValue }) => {
    try {
      return await transactionApi.getByEtudiant(etudiantId, filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des transactions');
    }
  }
);

export const createTransaction = createAsyncThunk(
  'transaction/create',
  async (data: CreateTransactionData, { rejectWithValue }) => {
    try {
      return await transactionApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création de la transaction');
    }
  }
);

export const updateTransactionStatut = createAsyncThunk(
  'transaction/updateStatut',
  async ({ id, statut, details }: { 
    id: string; 
    statut: Transaction['statut']; 
    details?: any 
  }, { rejectWithValue }) => {
    try {
      return await transactionApi.updateStatut(id, statut, details);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour du statut');
    }
  }
);

export const cancelTransaction = createAsyncThunk(
  'transaction/cancel',
  async ({ id, reason }: { id: string; reason?: string }, { rejectWithValue }) => {
    try {
      return await transactionApi.cancel(id, reason);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'annulation de la transaction');
    }
  }
);

export const refundTransaction = createAsyncThunk(
  'transaction/refund',
  async (data: RefundTransactionData, { rejectWithValue }) => {
    try {
      return await transactionApi.refund(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du remboursement');
    }
  }
);

export const checkGatewayStatus = createAsyncThunk(
  'transaction/checkGatewayStatus',
  async (id: string, { rejectWithValue }) => {
    try {
      return await transactionApi.checkGatewayStatus(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la vérification du statut');
    }
  }
);

export const confirmTransaction = createAsyncThunk(
  'transaction/confirm',
  async ({ id, details }: { id: string; details?: any }, { rejectWithValue }) => {
    try {
      return await transactionApi.confirm(id, details);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la confirmation de la transaction');
    }
  }
);

export const fetchTransactionStats = createAsyncThunk(
  'transaction/fetchStats',
  async (filters?: { date_debut?: string; date_fin?: string; etudiant_id?: string; type?: string }, { rejectWithValue }) => {
    try {
      return await transactionApi.getStats(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des statistiques');
    }
  }
);

export const generateTransactionReceipt = createAsyncThunk(
  'transaction/generateReceipt',
  async ({ id, format }: { id: string; format?: 'pdf' | 'html' }, { rejectWithValue }) => {
    try {
      const blob = await transactionApi.generateReceipt(id, format);
      return { id, blob };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la génération du reçu');
    }
  }
);

export const sendTransactionReceipt = createAsyncThunk(
  'transaction/sendReceipt',
  async ({ id, email }: { id: string; email?: string }, { rejectWithValue }) => {
    try {
      await transactionApi.sendReceipt(id, email);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'envoi du reçu');
    }
  }
);

export const searchTransactions = createAsyncThunk(
  'transaction/search',
  async ({ query, filters }: { query: string; filters?: TransactionFilters }, { rejectWithValue }) => {
    try {
      return await transactionApi.search(query, filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la recherche de transactions');
    }
  }
);

export const fetchFailedTransactions = createAsyncThunk(
  'transaction/fetchFailed',
  async (limit: number = 50, { rejectWithValue }) => {
    try {
      return await transactionApi.getFailedTransactions(limit);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des transactions échouées');
    }
  }
);

export const fetchPendingTransactions = createAsyncThunk(
  'transaction/fetchPending',
  async (limit: number = 50, { rejectWithValue }) => {
    try {
      return await transactionApi.getPendingTransactions(limit);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des transactions en attente');
    }
  }
);

export const batchProcessTransactions = createAsyncThunk(
  'transaction/batchProcess',
  async ({ transactionIds, action, details }: { 
    transactionIds: string[]; 
    action: 'confirm' | 'cancel' | 'refund'; 
    details?: any 
  }, { rejectWithValue }) => {
    try {
      return await transactionApi.batchProcess(transactionIds, action, details);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du traitement en lot');
    }
  }
);

export const exportTransactions = createAsyncThunk(
  'transaction/export',
  async ({ filters, format }: { filters?: TransactionFilters; format?: 'excel' | 'pdf' | 'csv' }, { rejectWithValue }) => {
    try {
      const blob = await transactionApi.export(filters, format);
      return blob;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'export');
    }
  }
);

const initialState: TransactionState = {
  items: [],
  currentTransaction: null,
  stats: null,
  failedTransactions: [],
  pendingTransactions: [],
  pagination: null,
  filters: {
    statut: '',
    type: '',
    date_debut: '',
    date_fin: '',
    etudiant_id: '',
    methode_paiement: '',
    montant_min: null,
    montant_max: null,
  },
  loading: false,
  error: null,
  loadingStats: false,
  loadingReceipt: false,
  processingRefund: false,
};

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearCurrentTransaction: (state) => {
      state.currentTransaction = null;
    },
    clearStats: (state) => {
      state.stats = null;
    },
    updateTransactionLocally: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates };
      }
      if (state.currentTransaction?.id === id) {
        state.currentTransaction = { ...state.currentTransaction, ...updates };
      }
    },
    resetFilters: (state) => {
      state.filters = {
        statut: '',
        type: '',
        date_debut: '',
        date_fin: '',
        etudiant_id: '',
        methode_paiement: '',
        montant_min: null,
        montant_max: null,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all transactions
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch transaction by ID
      .addCase(fetchTransactionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTransaction = action.payload;
      })
      .addCase(fetchTransactionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch transactions by etudiant
      .addCase(fetchTransactionsByEtudiant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionsByEtudiant.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTransactionsByEtudiant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create transaction
      .addCase(createTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload.transaction);
        state.currentTransaction = action.payload.transaction;
      })
      .addCase(createTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update transaction status
      .addCase(updateTransactionStatut.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTransactionStatut.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentTransaction?.id === action.payload.id) {
          state.currentTransaction = action.payload;
        }
      })
      .addCase(updateTransactionStatut.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Cancel transaction
      .addCase(cancelTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cancelTransaction.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentTransaction?.id === action.payload.id) {
          state.currentTransaction = action.payload;
        }
      })
      .addCase(cancelTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Refund transaction
      .addCase(refundTransaction.pending, (state) => {
        state.processingRefund = true;
        state.error = null;
      })
      .addCase(refundTransaction.fulfilled, (state, action) => {
        state.processingRefund = false;
        // Update original transaction
        const index = state.items.findIndex(item => item.id === action.payload.original_transaction.id);
        if (index !== -1) {
          state.items[index] = action.payload.original_transaction;
        }
        // Add refund transaction
        state.items.push(action.payload.refund_transaction);
      })
      .addCase(refundTransaction.rejected, (state, action) => {
        state.processingRefund = false;
        state.error = action.payload as string;
      })
      // Check gateway status
      .addCase(checkGatewayStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkGatewayStatus.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.updated) {
          const index = state.items.findIndex(item => item.id === action.payload.transaction.id);
          if (index !== -1) {
            state.items[index] = action.payload.transaction;
          }
          if (state.currentTransaction?.id === action.payload.transaction.id) {
            state.currentTransaction = action.payload.transaction;
          }
        }
      })
      .addCase(checkGatewayStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Confirm transaction
      .addCase(confirmTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(confirmTransaction.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentTransaction?.id === action.payload.id) {
          state.currentTransaction = action.payload;
        }
      })
      .addCase(confirmTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch stats
      .addCase(fetchTransactionStats.pending, (state) => {
        state.loadingStats = true;
        state.error = null;
      })
      .addCase(fetchTransactionStats.fulfilled, (state, action) => {
        state.loadingStats = false;
        state.stats = action.payload;
      })
      .addCase(fetchTransactionStats.rejected, (state, action) => {
        state.loadingStats = false;
        state.error = action.payload as string;
      })
      // Generate receipt
      .addCase(generateTransactionReceipt.pending, (state) => {
        state.loadingReceipt = true;
        state.error = null;
      })
      .addCase(generateTransactionReceipt.fulfilled, (state) => {
        state.loadingReceipt = false;
      })
      .addCase(generateTransactionReceipt.rejected, (state, action) => {
        state.loadingReceipt = false;
        state.error = action.payload as string;
      })
      // Send receipt
      .addCase(sendTransactionReceipt.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendTransactionReceipt.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendTransactionReceipt.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Search transactions
      .addCase(searchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(searchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch failed transactions
      .addCase(fetchFailedTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFailedTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.failedTransactions = action.payload;
      })
      .addCase(fetchFailedTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch pending transactions
      .addCase(fetchPendingTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingTransactions = action.payload;
      })
      .addCase(fetchPendingTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Batch process
      .addCase(batchProcessTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(batchProcessTransactions.fulfilled, (state, action) => {
        state.loading = false;
        // Refresh the list or handle success response
      })
      .addCase(batchProcessTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Export transactions
      .addCase(exportTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(exportTransactions.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(exportTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { 
  clearError, 
  setFilters, 
  clearCurrentTransaction, 
  clearStats,
  updateTransactionLocally,
  resetFilters 
} = transactionSlice.actions;

export default transactionSlice.reducer;