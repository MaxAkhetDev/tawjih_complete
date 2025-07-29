import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { paiementApi, Paiement, PaiementStats } from '../../services/paiementApi';

interface PaiementState {
  paiements: Paiement[];
  userPaiements: Paiement[];
  currentPaiement: Paiement | null;
  stats: PaiementStats | null;
  loading: boolean;
  error: string | null;
  paymentInProgress: boolean;
  paymentResult: {
    success: boolean;
    message: string;
    paymentId?: string;
  } | null;
}

const initialState: PaiementState = {
  paiements: [],
  userPaiements: [],
  currentPaiement: null,
  stats: null,
  loading: false,
  error: null,
  paymentInProgress: false,
  paymentResult: null
};

export const fetchPaiements = createAsyncThunk('paiement/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await paiementApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des paiements');
  }
});

export const fetchUserPaiements = createAsyncThunk('paiement/fetchUserPayments', async (_, { rejectWithValue }) => {
  try {
    return await paiementApi.fetchUserPayments();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de vos paiements');
  }
});

export const initiatePaiement = createAsyncThunk('paiement/initiate', async (data: {
  abonnement_id: string;
  methode: 'carte' | 'virement' | 'paypal' | 'cmi' | 'payzone';
  return_url?: string;
}, { rejectWithValue }) => {
  try {
    return await paiementApi.initiate(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'initiation du paiement');
  }
});

export const verifyPaiement = createAsyncThunk('paiement/verify', async (paymentId: string, { rejectWithValue }) => {
  try {
    return await paiementApi.verify(paymentId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la vérification du paiement');
  }
});

export const confirmPaiement = createAsyncThunk('paiement/confirm', async (data: {
  payment_id: string;
  transaction_reference: string;
  status: 'success' | 'failed';
}, { rejectWithValue }) => {
  try {
    return await paiementApi.confirm(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la confirmation du paiement');
  }
});

export const requestRefund = createAsyncThunk('paiement/requestRefund', async ({ paymentId, reason }: { paymentId: string, reason: string }, { rejectWithValue }) => {
  try {
    return await paiementApi.requestRefund(paymentId, reason);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la demande de remboursement');
  }
});

export const downloadInvoice = createAsyncThunk('paiement/downloadInvoice', async (paymentId: string, { rejectWithValue }) => {
  try {
    const blob = await paiementApi.downloadInvoice(paymentId);
    // Créer un lien de téléchargement
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `facture_${paymentId}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    return paymentId;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du téléchargement de la facture');
  }
});

export const fetchPaiementStats = createAsyncThunk('paiement/fetchStats', async (period: 'week' | 'month' | 'year' | undefined, { rejectWithValue }) => {
  try {
    return await paiementApi.getStats(period);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des statistiques');
  }
});

const paiementSlice = createSlice({
  name: 'paiement',
  initialState,
  reducers: {
    setCurrentPaiement: (state, action) => {
      state.currentPaiement = action.payload;
    },
    clearCurrentPaiement: (state) => {
      state.currentPaiement = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearPaymentResult: (state) => {
      state.paymentResult = null;
    },
    setPaymentInProgress: (state, action) => {
      state.paymentInProgress = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all payments
      .addCase(fetchPaiements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaiements.fulfilled, (state, action) => {
        state.paiements = action.payload as Paiement[];
        state.loading = false;
      })
      .addCase(fetchPaiements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch user payments
      .addCase(fetchUserPaiements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserPaiements.fulfilled, (state, action) => {
        state.userPaiements = action.payload as Paiement[];
        state.loading = false;
      })
      .addCase(fetchUserPaiements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Initiate payment
      .addCase(initiatePaiement.pending, (state) => {
        state.paymentInProgress = true;
        state.error = null;
        state.paymentResult = null;
      })
      .addCase(initiatePaiement.fulfilled, (state, action) => {
        state.paymentInProgress = false;
        state.paymentResult = {
          success: true,
          message: 'Paiement initié avec succès',
          paymentId: action.payload.payment_id
        };
      })
      .addCase(initiatePaiement.rejected, (state, action) => {
        state.paymentInProgress = false;
        state.error = action.payload as string;
        state.paymentResult = {
          success: false,
          message: action.payload as string
        };
      })
      // Verify payment
      .addCase(verifyPaiement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyPaiement.fulfilled, (state, action) => {
        const payment = action.payload as Paiement;
        state.currentPaiement = payment;
        
        // Update in user payments if exists
        const index = state.userPaiements.findIndex(p => p.id === payment.id);
        if (index !== -1) {
          state.userPaiements[index] = payment;
        } else {
          state.userPaiements.unshift(payment);
        }
        
        state.loading = false;
      })
      .addCase(verifyPaiement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Confirm payment
      .addCase(confirmPaiement.fulfilled, (state, action) => {
        const payment = action.payload as Paiement;
        
        // Update payment in all relevant arrays
        const updatePayment = (p: Paiement) => p.id === payment.id ? payment : p;
        state.paiements = state.paiements.map(updatePayment);
        state.userPaiements = state.userPaiements.map(updatePayment);
        
        if (state.currentPaiement?.id === payment.id) {
          state.currentPaiement = payment;
        }
        
        if (payment.statut === 'valide') {
          state.paymentResult = {
            success: true,
            message: 'Paiement confirmé avec succès',
            paymentId: payment.id
          };
        }
      })
      // Request refund
      .addCase(requestRefund.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestRefund.fulfilled, (state, action) => {
        const payment = action.payload as Paiement;
        
        // Update payment status
        const updatePayment = (p: Paiement) => p.id === payment.id ? payment : p;
        state.paiements = state.paiements.map(updatePayment);
        state.userPaiements = state.userPaiements.map(updatePayment);
        
        if (state.currentPaiement?.id === payment.id) {
          state.currentPaiement = payment;
        }
        
        state.loading = false;
      })
      .addCase(requestRefund.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Download invoice
      .addCase(downloadInvoice.fulfilled, (state) => {
        // Success feedback could be shown via notification
      })
      .addCase(downloadInvoice.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Fetch stats
      .addCase(fetchPaiementStats.fulfilled, (state, action) => {
        state.stats = action.payload as PaiementStats;
      })
      .addCase(fetchPaiementStats.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { 
  setCurrentPaiement, 
  clearCurrentPaiement, 
  clearError, 
  clearPaymentResult, 
  setPaymentInProgress 
} = paiementSlice.actions;

export default paiementSlice.reducer;