import api from './api';

export interface Transaction {
  id: string;
  etudiant_id: string;
  etudiant_nom: string;
  etudiant_email: string;
  montant: number;
  type: 'abonnement' | 'remboursement' | 'penalite' | 'frais_service' | 'commission';
  statut: 'en_attente' | 'completee' | 'echouee' | 'annulee' | 'en_cours' | 'rembourse';
  date: string;
  reference: string;
  methode_paiement: 'carte_bancaire' | 'virement_bancaire' | 'cmi' | 'payzone' | 'payexpress' | 'especes';
  gateway_reference?: string;
  gateway_response?: any;
  description?: string;
  frais_gateway?: number;
  currency: 'MAD';
  abonnement_id?: string;
  refund_reason?: string;
  processed_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateTransactionData {
  etudiant_id: string;
  montant: number;
  type: 'abonnement' | 'penalite' | 'frais_service';
  methode_paiement: 'carte_bancaire' | 'virement_bancaire' | 'cmi' | 'payzone' | 'payexpress';
  description?: string;
  abonnement_id?: string;
  gateway_options?: {
    return_url?: string;
    cancel_url?: string;
    webhook_url?: string;
  };
}

export interface RefundTransactionData {
  transaction_id: string;
  montant?: number; // Si non spécifié, remboursement total
  reason: string;
  notify_student?: boolean;
}

export interface TransactionFilters {
  etudiant_id?: string;
  type?: string;
  statut?: string;
  methode_paiement?: string;
  date_debut?: string;
  date_fin?: string;
  montant_min?: number;
  montant_max?: number;
  reference?: string;
  gateway?: string;
  page?: number;
  per_page?: number;
  sort_by?: 'date' | 'montant' | 'reference';
  sort_order?: 'asc' | 'desc';
}

export interface TransactionStats {
  total_transactions: number;
  montant_total: number;
  montant_par_statut: Record<string, number>;
  montant_par_type: Record<string, number>;
  montant_par_methode: Record<string, number>;
  transactions_par_mois: {
    mois: string;
    nombre: number;
    montant: number;
  }[];
  taux_succes: number;
  temps_traitement_moyen: number; // en minutes
  frais_totaux: number;
}

export const transactionApi = {
  // Récupérer toutes les transactions avec filtres et pagination
  getAll: async (filters?: TransactionFilters): Promise<{
    data: Transaction[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await api.get(`/transactions?${params.toString()}`);
    return (response as any).data as {
      data: Transaction[];
      pagination: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
      };
    };
  },

  // Récupérer une transaction par ID
  getById: async (id: string): Promise<Transaction> => {
    const response = await api.get(`/transactions/${id}`);
    return ((response as any).data.data || (response as any).data) as Transaction;
  },

  // Récupérer les transactions d'un étudiant
  getByEtudiant: async (etudiantId: string, filters?: Omit<TransactionFilters, 'etudiant_id'>): Promise<Transaction[]> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await api.get(`/etudiants/${etudiantId}/transactions?${params.toString()}`);
    return ((response as any).data.data || (response as any).data) as Transaction[];
  },

  // Créer une nouvelle transaction (initier un paiement)
  create: async (data: CreateTransactionData): Promise<{
    transaction: Transaction;
    payment_url?: string; // Pour redirection vers gateway
    gateway_data?: any;
  }> => {
    const response = await api.post('/transactions', data);
    return ((response as any).data.data || (response as any).data) as {
      transaction: Transaction;
      payment_url?: string;
      gateway_data?: any;
    };
  },

  // Mettre à jour le statut d'une transaction (admin/webhook)
  updateStatut: async (id: string, statut: Transaction['statut'], details?: {
    gateway_reference?: string;
    gateway_response?: any;
    processed_at?: string;
  }): Promise<Transaction> => {
    const response = await api.put(`/transactions/${id}/statut`, {
      statut,
      ...details,
    });
    return ((response as any).data.data || (response as any).data) as Transaction;
  },

  // Annuler une transaction
  cancel: async (id: string, reason?: string): Promise<Transaction> => {
    const response = await api.post(`/transactions/${id}/cancel`, {
      reason,
    });
    return ((response as any).data.data || (response as any).data) as Transaction;
  },

  // Rembourser une transaction
  refund: async (data: RefundTransactionData): Promise<{
    original_transaction: Transaction;
    refund_transaction: Transaction;
  }> => {
    const response = await api.post('/transactions/refund', data);
    return ((response as any).data.data || (response as any).data) as {
      original_transaction: Transaction;
      refund_transaction: Transaction;
    };
  },

  // Vérifier le statut d'une transaction auprès du gateway
  checkGatewayStatus: async (id: string): Promise<{
    transaction: Transaction;
    gateway_status: any;
    updated: boolean;
  }> => {
    const response = await api.post(`/transactions/${id}/check-status`);
    return ((response as any).data.data || (response as any).data) as {
      transaction: Transaction;
      gateway_status: any;
      updated: boolean;
    };
  },

  // Confirmer manuellement une transaction (admin)
  confirm: async (id: string, details?: {
    gateway_reference?: string;
    notes?: string;
  }): Promise<Transaction> => {
    const response = await api.post(`/transactions/${id}/confirm`, details);
    return ((response as any).data.data || (response as any).data) as Transaction;
  },

  // Récupérer les statistiques des transactions
  getStats: async (filters?: {
    date_debut?: string;
    date_fin?: string;
    etudiant_id?: string;
    type?: string;
  }): Promise<TransactionStats> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    
    const response = await api.get(`/transactions/statistiques?${params.toString()}`);
    return ((response as any).data.data || (response as any).data) as TransactionStats;
  },

  // Générer un reçu de transaction
  generateReceipt: async (id: string, format: 'pdf' | 'html' = 'pdf'): Promise<Blob> => {
    const response = await api.get(`/transactions/${id}/receipt?format=${format}`, {
      responseType: 'blob',
    });
    return (response as any).data as Blob;
  },

  // Envoyer un reçu par email
  sendReceipt: async (id: string, email?: string): Promise<void> => {
    await api.post(`/transactions/${id}/send-receipt`, {
      email,
    });
  },

  // Rechercher des transactions
  search: async (query: string, filters?: TransactionFilters): Promise<Transaction[]> => {
    const params = new URLSearchParams();
    params.append('q', query);
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await api.get(`/transactions/search?${params.toString()}`);
    return ((response as any).data.data || (response as any).data) as Transaction[];
  },

  // Exporter les transactions
  export: async (filters?: TransactionFilters, format: 'excel' | 'pdf' | 'csv' = 'excel'): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    params.append('format', format);
    
    const response = await api.get(`/transactions/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return (response as any).data as Blob;
  },

  // Récupérer les échecs de paiement récents (admin)
  getFailedTransactions: async (limit: number = 50): Promise<Transaction[]> => {
    const response = await api.get(`/transactions/failed?limit=${limit}`);
    return ((response as any).data.data || (response as any).data) as Transaction[];
  },

  // Récupérer les transactions en attente (admin)
  getPendingTransactions: async (limit: number = 50): Promise<Transaction[]> => {
    const response = await api.get(`/transactions/pending?limit=${limit}`);
    return ((response as any).data.data || (response as any).data) as Transaction[];
  },

  // Traitement en lot des transactions (admin)
  batchProcess: async (transactionIds: string[], action: 'confirm' | 'cancel' | 'refund', details?: any): Promise<{
    success: string[];
    failed: { id: string; error: string }[];
  }> => {
    const response = await api.post('/transactions/batch-process', {
      transaction_ids: transactionIds,
      action,
      details,
    });
    return ((response as any).data.data || (response as any).data) as {
      success: string[];
      failed: { id: string; error: string }[];
    };
  },

  // Réconciliation avec les relevés bancaires (admin)
  reconcile: async (data: {
    date: string;
    bank_transactions: {
      reference: string;
      montant: number;
      date: string;
    }[];
  }): Promise<{
    matched: { transaction_id: string; bank_reference: string }[];
    unmatched_platform: Transaction[];
    unmatched_bank: any[];
  }> => {
    const response = await api.post('/transactions/reconcile', data);
    return ((response as any).data.data || (response as any).data) as {
      matched: { transaction_id: string; bank_reference: string }[];
      unmatched_platform: Transaction[];
      unmatched_bank: any[];
    };
  },
};
