import api from './api';

// Services pour les utilisateurs

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role?: string;
  tel?: string;
  created_at?: string;
  updated_at?: string;
}

export const userApi = {
  fetchAll: async (): Promise<User[]> => {
    const response = await api.get('/api/v1/users');
    return (response as any).data as User[];
  },

  create: async (data: Partial<User>): Promise<User> => {
    const response = await api.post('/api/v1/users', data);
    return (response as any).data as User;
  },

  update: async (id: string, data: Partial<User>): Promise<User> => {
    const response = await api.put(`/api/v1/users/${id}`, data);
    return (response as any).data as User;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/users/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<User> => {
    const response = await api.get(`/api/v1/users/${id}`);
    return (response as any).data as User;
  }
};
