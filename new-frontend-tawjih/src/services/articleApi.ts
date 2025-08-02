import api from './api';

export interface Article {
  id: string;
  titre: string;
  contenu: string;
  image_principale?: string;
  documents?: string[]; // stored as JSON array
  date_publication?: string;
  user_id: string;
  created_at?: string;
  updated_at?: string;
}

export const articleApi = {
  fetchAll: async (): Promise<Article[]> => {
    const response = await api.get('/api/v1/articles');
    return response.data as Article[];
  },

  fetchById: async (id: string): Promise<Article> => {
    const response = await api.get(`/api/v1/articles/${id}`);
    // If your backend wraps the response in a 'status' object, adjust accordingly
    return response.data as Article;
  },

  create: async (data: Partial<Article>): Promise<Article> => {
    const response = await api.post<Article>('/api/v1/articles', data);
    return response.data as Article;
  },

  update: async (id: string, data: Partial<Article>): Promise<Article> => {
    const response = await api.put<Article>(`/api/v1/articles/${id}`, data);
    return response.data as Article;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/articles/${id}`);
  },

  // If you add custom endpoints for publish/archive/upload, add them here
  // Example for image upload:
  uploadImage: async (id: string, file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image_principale', file);
    const response = await api.post(`/api/v1/articles/${id}/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return (response.data as { url: string }).url;
  }
};