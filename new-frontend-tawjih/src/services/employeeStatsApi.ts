import api from './api';

export interface EmployeeStats {
  total_etudiants: number;
  candidatures_en_attente: number;
  documents_a_reviser: number;
  messages_pendants: number;
  performance_stats: PerformanceMonth[];
  top_universites: TopUniversite[];
  taches_assignees: number;
  taches_completees: number;
  taux_completion: number;
  temps_moyen_traitement: number; // en heures
  evaluations_mois: number;
  notes_moyenne: number;
}

export interface PerformanceMonth {
  mois: string;
  candidatures: number;
  acceptations: number;
  rejets: number;
  taux_acceptation: number;
  temps_moyen: number; // en jours
}

export interface TopUniversite {
  nom: string;
  candidatures: number;
  acceptations: number;
  taux_acceptation: number;
}

export interface EmployeeDetailedStats {
  candidatures_par_status: Record<string, number>;
  candidatures_par_mois: Record<string, number>;
  candidatures_par_universite: Record<string, number>;
  candidatures_par_niveau: Record<string, number>;
  temps_traitement_moyen: Record<string, number>; // par type de document
  notes_evaluations: {
    moyenne: number;
    total: number;
    repartition: Record<string, number>;
  };
  comparaison_equipe: {
    rang: number;
    total_employes: number;
    meilleur_taux: number;
    mon_taux: number;
  };
}

export interface StatsFilters {
  date_debut?: string;
  date_fin?: string;
  universite_id?: string;
  niveau_etude?: string;
  type_candidature?: string;
  employee_id?: string;
}

export const employeeStatsApi = {
  // Récupérer les statistiques générales de l'employé connecté
  getMyStats: async (filters?: StatsFilters): Promise<EmployeeStats> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    
    const response = await api.get(`/employee/stats?${params.toString()}`);
    return (response.data as { data?: EmployeeStats }).data || (response.data as EmployeeStats);
  },

  // Récupérer les statistiques détaillées de l'employé connecté
  getMyDetailedStats: async (filters?: StatsFilters): Promise<EmployeeDetailedStats> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    
    const response = await api.get(`/employee/stats/detailed?${params.toString()}`);
    return (response.data as { data?: EmployeeDetailedStats }).data || (response.data as EmployeeDetailedStats);
  },

  // Récupérer les statistiques d'un employé spécifique (pour les managers)
  getEmployeeStats: async (employeeId: string, filters?: StatsFilters): Promise<EmployeeStats> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    
    const response = await api.get(`/employees/${employeeId}/stats?${params.toString()}`);
    const data = response.data as { data?: EmployeeStats } | EmployeeStats;
    return (data as { data?: EmployeeStats }).data || (data as EmployeeStats);
  },

  // Récupérer les performances mensuelles
  getMonthlyPerformance: async (year?: number): Promise<PerformanceMonth[]> => {
    const params = new URLSearchParams();
    if (year) params.append('year', year.toString());
    
    const response = await api.get(`/employee/performance/monthly?${params.toString()}`);
    const data = response.data as { data?: PerformanceMonth[] } | PerformanceMonth[];
    return (data as { data?: PerformanceMonth[] }).data || (data as PerformanceMonth[]);
  },

  // Récupérer le classement de l'employé dans l'équipe
  getTeamRanking: async (periode?: 'month' | 'quarter' | 'year'): Promise<{
    rang: number;
    total_employes: number;
    points: number;
    meilleur_points: number;
    progression: number;
  }> => {
    const params = new URLSearchParams();
    if (periode) params.append('periode', periode);
    
    const response = await api.get(`/employee/ranking?${params.toString()}`);
    const data = response.data as { data?: {
      rang: number;
      total_employes: number;
      points: number;
      meilleur_points: number;
      progression: number;
    }} | {
      rang: number;
      total_employes: number;
      points: number;
      meilleur_points: number;
      progression: number;
    };
    return (data as { data?: any }).data || (data as any);
  },

  // Récupérer les objectifs et leur progression
  getObjectives: async (): Promise<{
    objectifs_mensuels: {
      candidatures_cible: number;
      candidatures_actuel: number;
      taux_acceptation_cible: number;
      taux_acceptation_actuel: number;
      temps_traitement_cible: number; // en heures
      temps_traitement_actuel: number;
    };
    progression_carriere: {
      niveau_actuel: string;
      points_actuels: number;
      points_niveau_suivant: number;
      competences_requises: string[];
    };
  }> => {
    const response = await api.get('/employee/objectives');
    const data = response.data as unknown as { data?: {
      objectifs_mensuels: {
        candidatures_cible: number;
        candidatures_actuel: number;
        taux_acceptation_cible: number;
        taux_acceptation_actuel: number;
        temps_traitement_cible: number;
        temps_traitement_actuel: number;
      };
      progression_carriere: {
        niveau_actuel: string;
        points_actuels: number;
        points_niveau_suivant: number;
        competences_requises: string[];
      };
    }} | {
      objectifs_mensuels: {
        candidatures_cible: number;
        candidatures_actuel: number;
        taux_acceptation_cible: number;
        taux_acceptation_actuel: number;
        temps_traitement_cible: number;
        temps_traitement_actuel: number;
      };
      progression_carriere: {
        niveau_actuel: string;
        points_actuels: number;
        points_niveau_suivant: number;
        competences_requises: string[];
      };
    };
    return (data as { data?: any }).data || (data as any);
  },

  // Récupérer l'historique des activités récentes
  getRecentActivities: async (limit: number = 10): Promise<{
    id: string;
    type: 'candidature' | 'document' | 'message' | 'evaluation';
    action: string;
    description: string;
    etudiant_nom?: string;
    universite_nom?: string;
    date: string;
    statut?: string;
  }[]> => {
    const response = await api.get(`/employee/activities?limit=${limit}`);
    const data = response.data as { data?: {
      id: string;
      type: 'candidature' | 'document' | 'message' | 'evaluation';
      action: string;
      description: string;
      etudiant_nom?: string;
      universite_nom?: string;
      date: string;
      statut?: string;
    }[] } | {
      id: string;
      type: 'candidature' | 'document' | 'message' | 'evaluation';
      action: string;
      description: string;
      etudiant_nom?: string;
      universite_nom?: string;
      date: string;
      statut?: string;
    }[];
    return (data as { data?: any }).data || (data as any);
  },

  // Exporter les statistiques
  exportStats: async (
    filters?: StatsFilters, 
    format: 'excel' | 'pdf' = 'excel',
    type: 'summary' | 'detailed' = 'summary'
  ): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    params.append('format', format);
    params.append('type', type);
    
    const response = await api.get(`/employee/stats/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },

  // Mettre à jour les préférences de tableau de bord
  updateDashboardPreferences: async (preferences: {
    widgets_visibles: string[];
    ordre_widgets: string[];
    theme: 'light' | 'dark';
    notifications_actives: boolean;
  }): Promise<void> => {
    await api.put('/employee/preferences/dashboard', preferences);
  },

  // Récupérer les notifications de performance
  getPerformanceNotifications: async (): Promise<{
    id: string;
    type: 'objectif_atteint' | 'retard_traitement' | 'nouveau_niveau' | 'feedback_recu';
    titre: string;
    message: string;
    date: string;
    lu: boolean;
    priorite: 'low' | 'medium' | 'high';
  }[]> => {
    const response = await api.get('/employee/notifications/performance');
    const data = response.data as { data?: {
      id: string;
      type: 'objectif_atteint' | 'retard_traitement' | 'nouveau_niveau' | 'feedback_recu';
      titre: string;
      message: string;
      date: string;
      lu: boolean;
      priorite: 'low' | 'medium' | 'high';
    }[] } | {
      id: string;
      type: 'objectif_atteint' | 'retard_traitement' | 'nouveau_niveau' | 'feedback_recu';
      titre: string;
      message: string;
      date: string;
      lu: boolean;
      priorite: 'low' | 'medium' | 'high';
    }[];
    return (data as { data?: any }).data || (data as any);
  },
};
