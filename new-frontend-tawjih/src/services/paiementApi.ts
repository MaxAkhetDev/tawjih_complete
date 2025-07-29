import api from './api';

export interface Paiement {
  id: string;
  user_id: string;
  abonnement_id?: string;
  montant: number;
  devise: 'MAD' | 'EUR' | 'USD';
  statut: 'en_attente' | 'valide' | 'refuse' | 'rembourse';
  methode: 'carte' | 'virement' | 'paypal' | 'cmi' | 'payzone';
  reference_transaction: string;
  date_paiement?: string;
  date_expiration?: string;
  description?: string;
  facture_url?: string;
  user?: {
    id: string;
    nom: string;
    prenom: string;
    email: string;
  };
  abonnement?: {
    id: string;
    nom: string;
    prix: number;
    duree: number;
  };
  created_at?: string;
  updated_at?: string;
}

export interface PaiementStats {
  total_paiements: number;
  montant_total: number;
  paiements_valides: number;
  paiements_en_attente: number;
  paiements_refuses: number;
  revenus_mensuels: number;
  taux_reussite: number;
}

export const paiementApi = {
  fetchAll: async (): Promise<Paiement[]> => {
    const response = await api.get('/api/v1/paiements');
    return response.data as Paiement[];
  },

  fetchById: async (id: string): Promise<Paiement> => {
    const response = await api.get(`/api/v1/paiements/${id}`);
    return response.data as Paiement;
  },

  fetchByUser: async (userId: string): Promise<Paiement[]> => {
    const response = await api.get(`/api/v1/paiements/user/${userId}`);
    return response.data as Paiement[];
  },

  fetchUserPayments: async (): Promise<Paiement[]> => {
    const response = await api.get('/api/v1/paiements/user');
    return response.data as Paiement[];
  },

  initiate: async (data: {
    abonnement_id: string;
    methode: 'carte' | 'virement' | 'paypal' | 'cmi' | 'payzone';
    return_url?: string;
  }): Promise<{
    payment_id: string;
    redirect_url?: string;
    reference: string;
  }> => {
    const response = await api.post('/api/v1/paiements/initiate', data);
    return response.data as {
      payment_id: string;
      redirect_url?: string;
      reference: string;
    };
  },

  verify: async (paymentId: string): Promise<Paiement> => {
    const response = await api.get(`/api/v1/paiements/${paymentId}/verify`);
    return response.data as Paiement;
  },

  confirm: async (data: {
    payment_id: string;
    transaction_reference: string;
    status: 'success' | 'failed';
  }): Promise<Paiement> => {
    const response = await api.post('/api/v1/paiements/confirm', data);
    return response.data as Paiement;
  },

  requestRefund: async (paymentId: string, reason: string): Promise<Paiement> => {
    const response = await api.post(`/api/v1/paiements/${paymentId}/refund`, { reason });
    return response.data as Paiement;
  },

  downloadInvoice: async (paymentId: string): Promise<Blob> => {
    const response = await api.get(`/api/v1/paiements/${paymentId}/invoice`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },

  getStats: async (period?: 'week' | 'month' | 'year'): Promise<PaiementStats> => {
    const params = period ? `?period=${period}` : '';
    const response = await api.get(`/api/v1/paiements/stats${params}`);
    return response.data as PaiementStats;
  },

  export: async (filters?: {
    date_debut?: string;
    date_fin?: string;
    statut?: string;
    methode?: string;
  }, format: 'excel' | 'pdf' = 'excel'): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    params.append('format', format);
    
    const response = await api.get(`/api/v1/paiements/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },
};
