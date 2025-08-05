import api from './api';

export interface Event {
  id: string;
  titre: string;
  description?: string;
  date_debut: string;
  date_fin?: string;
  type: 'examen' | 'inscription' | 'paiement' | 'reunion' | 'deadline' | 'autre';
  priority: 'low' | 'medium' | 'high';
  user_id?: string; // Si événement personnel
  universite_id?: string; // Si lié à une université
  candidature_id?: string; // Si lié à une candidature
  all_day: boolean;
  recurrent: boolean;
  recurrence_pattern?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  reminder_minutes?: number; // Rappel X minutes avant
  couleur: string;
  statut: 'active' | 'completed' | 'cancelled';
  user?: {
    id: string;
    nom: string;
    prenom: string;
  };
  universite?: {
    id: string;
    nom: string;
  };
  created_at?: string;
  updated_at?: string;
}

export const eventApi = {
  fetchAll: async (): Promise<Event[]> => {
    const response = await api.get('/api/v1/events');
    return response.data as Event[];
  },

  fetchById: async (id: string): Promise<Event> => {
    const response = await api.get(`/api/v1/events/${id}`);
    return response.data as Event;
  },

  fetchUserEvents: async (): Promise<Event[]> => {
    const response = await api.get('/api/v1/events/my-events');
    return response.data as Event[];
  },

  fetchByDateRange: async (startDate: string, endDate: string): Promise<Event[]> => {
    const response = await api.get('/api/v1/events/range', {
      params: { start_date: startDate, end_date: endDate }
    });
    return response.data as Event[];
  },

  fetchByType: async (type: string): Promise<Event[]> => {
    const response = await api.get(`/api/v1/events/type/${type}`);
    return response.data as Event[];
  },

  fetchUpcoming: async (limit?: number): Promise<Event[]> => {
    const params = limit ? { limit } : {};
    const response = await api.get('/api/v1/events/upcoming', { params });
    return response.data as Event[];
  },

  create: async (data: Partial<Event>): Promise<Event> => {
    const response = await api.post('/api/v1/events/create/', data);
    return response.data as Event;
  },

  update: async (id: string, data: Partial<Event>): Promise<Event> => {
    const response = await api.put(`/api/v1/events/${id}`, data);
    return response.data as Event;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/events/${id}`);
  },

  markAsCompleted: async (id: string): Promise<Event> => {
    const response = await api.patch(`/api/v1/events/${id}/complete`);
    return response.data as Event;
  },

  // Fonctionnalités spécifiques au système TAWJIH
  createApplicationDeadline: async (data: {
    candidature_id: string;
    date_limite: string;
    titre?: string;
  }): Promise<Event> => {
    const response = await api.post('/api/v1/events/application-deadline', data);
    return response.data as Event;
  },

  createPaymentReminder: async (data: {
    abonnement_id: string;
    date_echeance: string;
    titre?: string;
  }): Promise<Event> => {
    const response = await api.post('/api/v1/events/payment-reminder', data);
    return response.data as Event;
  },

  // Synchronisation avec calendriers externes
  exportToIcal: async (userId?: string): Promise<Blob> => {
    const params = userId ? { user_id: userId } : {};
    const response = await api.get('/api/v1/events/export/ical', {
      params,
      responseType: 'blob'
    });
    return response.data as Blob;
  },

  confirmParticipation: async (id: string, participe: boolean): Promise<Event> => {
    const response = await api.patch(`/api/v1/events/${id}/participation`, { participe });
    return response.data as Event;
  },

  getReminders: async (eventId: string): Promise<any[]> => {
    const response = await api.get(`/api/v1/events/${eventId}/reminders`);
    return response.data as any[];
  },


  createReminder: async (eventId: string, type: 'email' | 'sms' | 'push', minutesAvant: number): Promise<any> => {
    const response = await api.post(`/api/v1/events/${eventId}/reminders`, { type, minutes_avant: minutesAvant });
    return response.data;
  },

  deleteReminder: async (reminderId: string): Promise<void> => {

    await api.delete(`/api/v1/reminders/${reminderId}`);
  },

  exportCalendar: async (filters?: { [key: string]: any }, format: 'ics' | 'pdf' = 'ics'): Promise<Blob> => {
    const params = { ...(filters || {}), format };
    const response = await api.get('/api/v1/events/export', {
      params,
      responseType: 'blob'
    });
    return response.data as Blob;
  }
};
