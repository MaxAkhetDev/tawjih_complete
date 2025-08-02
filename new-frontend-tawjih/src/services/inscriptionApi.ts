import api from './api';

// Service API pour l'inscription complète des étudiants
export const inscriptionApi = {
  // Étape 1: Informations personnelles
  createEtudiantPersonalInfo: async (data: FormData) => {
    const response = await api.post('/api/v1/etudiants', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Étape 2: Informations parentales
  createParentInfo: async (data: FormData) => {
    const response = await api.post('/api/v1/peremere', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Étape 3: Informations du tuteur
  createTuteurInfo: async (data: FormData) => {
    const response = await api.post('/api/v1/tuteurs/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Étape 4: Informations du baccalauréat
  createBaccalaureatInfo: async (data: FormData) => {
    const response = await api.post('/api/v1/bacnotes/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Étape 5: Informations supplémentaires
  createSupplementaryInfo: async (data: FormData) => {
    const response = await api.post('/api/v1/supinfo/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Récupérer les informations complètes d'un étudiant
  getEtudiantComplet: async (userId: string) => {
    const response = await api.get(`/api/v1/user/etudiants/${userId}`);
    return response.data as any;
  },

  // Mettre à jour les informations personnelles
  updateEtudiantPersonalInfo: async (id: string, data: FormData) => {
    const response = await api.put(`/api/v1/etudiants/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data;
  },

  // Récupérer les loisirs disponibles
  getLoisirs: async () => {
    const response = await api.get('/api/v1/loisirs/');
    return response.data as any;
  },

  // Récupérer les langues disponibles
  getLangues: async () => {
    const response = await api.get('/api/v1/langues/');
    return response.data as any;
  },

  // Vérifier le statut de l'inscription
  checkInscriptionStatus: async (userId: string) => {
    try {
      const response = await api.get(`/api/v1/user/etudiants/${userId}`);
      const data = response.data as any;
      
      return {
        hasPersonalInfo: !!data.etudiant,
        hasParentInfo: !!data.parents && data.parents.length > 0,
        hasTuteurInfo: !!data.tuteur && data.tuteur.length > 0,
        hasBaccalaureatInfo: !!data.baccalaureat && data.baccalaureat.length > 0,
        hasSupplementaryInfo: !!data.loisirs && data.loisirs.length > 0,
        isComplete: !!(
          data.etudiant && 
          data.parents?.length > 0 && 
          data.tuteur?.length > 0 && 
          data.baccalaureat?.length > 0 && 
          data.loisirs?.length > 0
        ),
        data
      };
    } catch (error) {
      return {
        hasPersonalInfo: false,
        hasParentInfo: false,
        hasTuteurInfo: false,
        hasBaccalaureatInfo: false,
        hasSupplementaryInfo: false,
        isComplete: false,
        data: null
      };
    }
  }
};

// Service API spécialisé pour les étudiants (compatible avec l'ancien système)
export const etudiantApiNew = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/etudiants/');
    return response.data as any;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/etudiants/', data);
    return response.data as any;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/etudiants/${id}`, data);
    return response.data as any;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/etudiants/${id}/`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/etudiants/${id}`);
    return response.data as any;
  },

  fetchByUserId: async (userId: string) => {
    const response = await api.get(`/api/v1/user/etudiants/${userId}/`);
    return response.data as any;
  }
}

// API service for saving inscription
export async function saveInscription(data: any) {
  try {
    // You may need to adjust the URL to match your backend route
    const response = await fetch('/api/v1/inscription/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, errorMessage: errorData.message || 'Erreur serveur.' };
    }
    const responseData = await response.json();
    return { success: true, data: responseData };
  } catch (error: any) {
    return { success: false, errorMessage: error?.message || 'Erreur réseau.' };
  }
}
