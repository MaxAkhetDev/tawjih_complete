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
    return response.data as Article;
  },

  create: async (data: Partial<Article & { image_principale?: File; documents?: File[] }>): Promise<Article> => {
    // Si image_principale ou documents sont des fichiers, on envoie un FormData
    const isFile = (v: any) => Object.prototype.toString.call(v) === '[object File]';
    const hasFile = isFile(data.image_principale) || (Array.isArray(data.documents) && data.documents.some(isFile));
    if (hasFile) {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === 'image_principale') {
          if (isFile(value)) {
            formData.append('image_principale', value as File);
          }
        } else if (key === 'documents' && Array.isArray(value)) {
          value.forEach((file, idx) => {
            if (isFile(file)) {
            formData.append('documents[' + idx + ']', file as unknown as File);
            }
          });
        } else if (value !== undefined && value !== null) {
          if (typeof value === 'object') {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        }
      });
      const response = await api.post('/api/v1/articles', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data as Article;
    } else {
      const response = await api.post<Article>('/api/v1/articles', data);
      return response.data as Article;
    }
  },

  update: async (id: string, data: Partial<Article & { image_principale?: File; documents?: File[]; prevDocsKeep?: string[] }>): Promise<Article> => {
    // Même logique que pour create
    const isFile = (v: any) => Object.prototype.toString.call(v) === '[object File]';
    const hasFile = isFile(data.image_principale) || (Array.isArray(data.documents) && data.documents.some(isFile));
    if (hasFile) {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === 'image_principale' && isFile(value)) {
          formData.append('image_principale', value as File);
        } else if (key === 'documents' && Array.isArray(value)) {
          value.forEach((file, idx) => {
            if (isFile(file)) formData.append('documents[' + idx + ']', file as unknown as File);
          });
        } else if (key === 'prevDocsKeep' && Array.isArray(value)) {
          value.forEach((doc, idx) => formData.append('prevDocsKeep[' + idx + ']', String(doc)));
        } else if (value !== undefined && value !== null) {
          if (typeof value === 'object') {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        }
      });
      const response = await api.post(`/api/v1/articles/${id}?_method=PUT`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data as Article;
    } else {
      const response = await api.put<Article>(`/api/v1/articles/${id}`, data);
      return response.data as Article;
    }
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/articles/${id}`);
  },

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