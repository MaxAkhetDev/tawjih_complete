import api from './api';

export interface Article {
  id: string;
  titre: string;
  contenu: string;
  resume?: string;
  image?: string;
  categorie: string;
  tags?: string[];
  auteur_id?: string;
  auteur?: {
    id: string;
    nom: string;
    prenom: string;
  };
  statut: 'brouillon' | 'publié' | 'archivé';
  date_publication?: string;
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
    return response.data as Article;
  },

  fetchPublished: async (): Promise<Article[]> => {
    const response = await api.get('/api/v1/articles/published');
    return response.data as Article[];
  },

  fetchByCategorie: async (categorie: string): Promise<Article[]> => {
    const response = await api.get(`/api/v1/articles/categorie/${categorie}`);
    return response.data as Article[];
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

  publish: async (id: string): Promise<Article> => {
    const response = await api.post<Article>(`/api/v1/articles/${id}/publish`);
    return response.data as Article;
  },

  archive: async (id: string): Promise<Article> => {
    const response = await api.post<Article>(`/api/v1/articles/${id}/archive`);
    return response.data as Article;
  },

  uploadImage: async (id: string, file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post(`/api/v1/articles/${id}/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return (response.data as { url: string }).url;
  }
};
