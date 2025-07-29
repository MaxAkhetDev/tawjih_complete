import api from './api';

export interface GeneralStats {
  totalEtudiants: number;
  totalCandidatures: number;
  totalInscriptions: number;
  tauxReussite: number;
}

export interface MonthlyStats {
  mois: string;
  etudiants: number;
  candidatures: number;
  inscriptions: number;
}

export interface UniversiteStats {
  nom: string;
  etudiants: number;
  candidatures: number;
  inscriptions?: number;
  taux_acceptation?: number;
}

export interface RevenueStats {
  mois: string;
  revenue: number;
}

export interface StatistiquesData {
  generalStats: GeneralStats;
  monthlyStats: MonthlyStats[];
  universiteStats: UniversiteStats[];
  revenueStats: RevenueStats[];
}

export const statistiqueApi = {
  fetchAll: async (): Promise<StatistiquesData> => {
    const response = await api.get('/api/v1/statistiques');
    return response.data as StatistiquesData;
  },

  fetchGeneralStats: async (): Promise<GeneralStats> => {
    const response = await api.get('/api/v1/statistiques/general');
    return response.data as GeneralStats;
  },

  fetchMonthlyStats: async (year?: number): Promise<MonthlyStats[]> => {
    const params = year ? { year } : {};
    const response = await api.get('/api/v1/statistiques/monthly', { params });
    return response.data as MonthlyStats[];
  },

  fetchUniversiteStats: async (): Promise<UniversiteStats[]> => {
    const response = await api.get('/api/v1/statistiques/universites');
    return response.data as UniversiteStats[];
  },

  fetchRevenueStats: async (year?: number): Promise<RevenueStats[]> => {
    const params = year ? { year } : {};
    const response = await api.get('/api/v1/statistiques/revenue', { params });
    return response.data as RevenueStats[];
  },

  fetchDashboardStats: async (): Promise<{
    totalUsers: number;
    activeSubscriptions: number;
    monthlyRevenue: number;
    recentApplications: number;
  }> => {
    const response = await api.get('/api/v1/statistiques/dashboard');
    return response.data as {
      totalUsers: number;
      activeSubscriptions: number;
      monthlyRevenue: number;
      recentApplications: number;
    };
  },

  fetchByDateRange: async (startDate: string, endDate: string): Promise<StatistiquesData> => {
    const response = await api.get('/api/v1/statistiques/range', {
      params: { start_date: startDate, end_date: endDate }
    });
    return response.data as StatistiquesData;
  }
};
