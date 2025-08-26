import api from './api';

// =================== BACCALAUREAT API ===================
export interface BaccalaureatData {
  etab_nom_1bac: string;
  etab_adresse: string;
  etab_nom_2bac: string;
  etab_type: string;
  filiere_1bac: string;
  filiere_2bac: string;
  option: string;
  bac_type: string;
  annee_1bac: number;
  annee_2bac: number;
  etudiant_id: number;
  
  // Notes
  moy_regional: number;
  note_ar_regional: number;
  note_fr_regional: number;
  moy_general_cc_1bac: number;
  moy_cc_s1_2bac: number;
  note_cc_math: number;
  note_cc_pc: number;
  note_cc_fr: number;
  note_cc_ang: number;
  note_cc_sp: number;
  
  // Fichiers
  attestation_bac?: File;
  attestation_bac_digital?: File;
  releve_note_national?: File;
  releve_note_regional?: File;
  releve_note_s1_2bac?: File;
  releve_note_s2_2bac?: File;
  releve_note_s1_1bac?: File;
  releve_note_s2_1bac?: File;
  
  id?: number;
}

export interface BaccalaureatResponse {
  status: boolean;
  message: string;
  bacnote?: any;
}

export const adminBaccalaureatApi = {
  // Créer ou mettre à jour le baccalauréat d'un étudiant
  createOrUpdate: async (data: BaccalaureatData): Promise<BaccalaureatResponse> => {
    const formData = new FormData();
    
    // Ajouter tous les champs du baccalauréat
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await api.post('/api/v1/bacnotes', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data as BaccalaureatResponse;
  },

  // Récupérer le baccalauréat d'un étudiant
  getByEtudiant: async (etudiantId: string): Promise<BaccalaureatResponse> => {
    const response = await api.get(`/api/v1/bacnotes/${etudiantId}`);
    return response.data as BaccalaureatResponse;
  },

  // Mettre à jour par ID étudiant
  updateByEtudiant: async (etudiantId: string, data: Partial<BaccalaureatData>): Promise<BaccalaureatResponse> => {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await api.put(`/api/v1/bacnote/by-etudiant/${etudiantId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data as BaccalaureatResponse;
  }
};

// =================== PARENTS API ===================
export interface ParentData {
  // Père
  pere_vivant: boolean;
  nom_pere: string;
  nom_ar_pere: string;
  prenom_pere: string;
  prenom_ar_pere: string;
  cin_pere: string;
  profession_pere: string;
  profession_ar_pere: string;
  tel_pere: string;
  email_pere?: string;
  lieu_travail_pere: string;
  lieu_ar_pere: string;
  date_naiss_pere: string;
  
  // Mère
  mere_vivant: boolean;
  nom_mere: string;
  nom_ar_mere: string;
  prenom_mere: string;
  prenom_ar_mere: string;
  cin_mere: string;
  profession_mere: string;
  profession_ar_mere: string;
  tel_mere: string;
  email_mere?: string;
  lieu_travail_mere: string;
  lieu_ar_mere: string;
  date_naiss_mere: string;
  
  etudiant_id: number;
}

export interface ParentResponse {
  status: boolean;
  message: string;
  pere?: any;
  mere?: any;
}

export const adminParentsApi = {
  // Créer les parents (père et mère)
  create: async (data: ParentData): Promise<ParentResponse> => {
    const response = await api.post('/api/v1/peremere', data);
    return response.data as ParentResponse;
  },

  // Mettre à jour les parents
  update: async (data: ParentData): Promise<ParentResponse> => {
    const response = await api.put('/api/v1/peremere', data);
    return response.data as ParentResponse;
  },

  // Récupérer les parents d'un étudiant
  getByEtudiant: async (etudiantId: string): Promise<ParentResponse> => {
    const response = await api.get(`/api/v1/peremere/${etudiantId}`);
    return response.data as ParentResponse;
  }
};

// =================== TUTEUR API ===================
export interface TuteurData {
  tuteur_nom: string;
  tuteur_nom_ar: string;
  tuteur_prenom: string;
  tuteur_prenom_ar: string;
  tuteur_cin: string;
  tuteur_profession: string;
  tuteur_profession_ar: string;
  tuteur_tel: string;
  tuteur_email?: string;
  tuteur_lieu_travail: string;
  tuteur_lieu_travail_ar: string;
  tuteur_date_naissance: string;
  tuteur_relation: string;
  etudiant_id: number;
  id?: number;
}

export interface TuteurResponse {
  status: boolean;
  message: string;
  tuteur?: any;
}

export const adminTuteurApi = {
  // Créer ou mettre à jour un tuteur
  createOrUpdate: async (data: TuteurData): Promise<TuteurResponse> => {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    const response = await api.post('/api/v1/tuteurs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data as TuteurResponse;
  },

  // Récupérer le tuteur d'un étudiant
  getByEtudiant: async (etudiantId: string): Promise<TuteurResponse> => {
    const response = await api.get(`/api/v1/tuteurs/by-etudiant/${etudiantId}`);
    return response.data as TuteurResponse;
  },

  // Mettre à jour par ID étudiant
  updateByEtudiant: async (etudiantId: string, data: Partial<TuteurData>): Promise<TuteurResponse> => {
    const response = await api.put(`/api/v1/tuteurs/by-etudiant/${etudiantId}`, data);
    return response.data as TuteurResponse;
  }
};

// =================== INFORMATIONS SUPPLEMENTAIRES API ===================
export interface SupplementaryData {
  etudiant_id: number;
  loisirs: Array<{
    loisir_id: number;
    range_loisir: number;
  }>;
  langues: Array<{
    langue_id: number;
    range_langue: number;
  }>;
  diplomes?: Array<{
    nom: string;
    domaine: string;
  }>;
  prix?: Array<{
    nom: string;
    domaine: string;
  }>;
}

export interface SupplementaryResponse {
  status: boolean;
  message: string;
  supinfo?: {
    loisirs: any[];
    langues: any[];
    diplomes: any[];
    prix: any[];
  };
}

export const adminSupplementaryApi = {
  // Créer les informations supplémentaires
  create: async (data: SupplementaryData): Promise<SupplementaryResponse> => {
    const response = await api.post('/api/v1/supinfo', data);
    return response.data as SupplementaryResponse;
  },

  // Récupérer les informations supplémentaires d'un étudiant
  getByEtudiant: async (etudiantId: string): Promise<SupplementaryResponse> => {
    const response = await api.get(`/api/v1/supinfo/${etudiantId}`);
    return response.data as SupplementaryResponse;
  }
};

// =================== LOISIRS ET LANGUES DISPONIBLES ===================
export const adminOptionsApi = {
  // Récupérer tous les loisirs disponibles
  getLoisirs: async (): Promise<any[]> => {
    const response = await api.get('/api/v1/loisirs');
    return response.data as any[];
  },

  // Récupérer toutes les langues disponibles
  getLangues: async (): Promise<any[]> => {
    const response = await api.get('/api/v1/langues');
    return response.data as any[];
  }
};
