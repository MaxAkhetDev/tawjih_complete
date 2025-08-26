import api from './api';
import { Etudiant } from '../models/Etudiant';

// Interface pour la création/modification d'un étudiant par l'admin
export interface AdminEtudiantFormData {
  // Informations de base - requises
  nom: string;
  prenom: string;
  nom_ar: string;
  prenom_ar: string;
  cne: string;
  cin: string;
  dfv_cin: string;
  date_naissance: string;
  genre: 'masculin' | 'feminin';
  lieu_naissance_fr: string;
  lieu_naissance_ar: string;
  ville_ar: string;
  ville_fr: string;
  email: string;
  email_mdp: string;
  email_aca: string;
  email_aca_mdp: string;
  tel: string;
  tel_fixe: string;
  tel_sec: string;
  tel_verf: string;
  adresse_fr: string;
  adresse_ar: string;
  taille_poids: number | string;
  taille_longueure: number | string;
  code_postale: number | string;
  couverture_medicale: string;
  carte_postal: number;
  compte_bancaire: number;
  handicap?: string | null; // Accepter null aussi
  identifiant_digitale_cs: string;
  date_creation: string;
  user_id?: string | null; // Accepter null aussi
  
  // Fichiers optionnels
  photo?: File;
  cin_recto?: File;
  cin_verso?: File;
  
  // ID pour mise à jour
  id?: string;
}

// Interface pour les étudiants avec relations
export interface EtudiantWithRelations extends Etudiant {
  offres?: any[];
  parentmps?: any[];
  tuteur?: any;
  conseiller?: any;
  baccalaureats?: any[];
  langues?: any[];
  abonnements?: any[];
}

// Service API pour la gestion admin des étudiants
export const adminEtudiantApi = {
  // Récupérer tous les étudiants avec leurs relations
  fetchAll: async (): Promise<EtudiantWithRelations[]> => {
    const response = await api.get('/api/v1/etudiants');
    return response.data as EtudiantWithRelations[];
  },

  // Récupérer un étudiant par ID
  fetchById: async (id: string): Promise<EtudiantWithRelations> => {
    const response = await api.get(`/api/v1/etudiants/${id}`);
    return response.data as EtudiantWithRelations;
  },

  // Créer un nouvel étudiant (admin)
  create: async (data: AdminEtudiantFormData): Promise<{ status: boolean; message: string; id?: string; etudiant?: Etudiant }> => {
    const formData = new FormData();
    
    // Ajouter tous les champs requis
    formData.append('nom', data.nom);
    formData.append('prenom', data.prenom);
    formData.append('nom_ar', data.nom_ar);
    formData.append('prenom_ar', data.prenom_ar);
    formData.append('cne', data.cne);
    formData.append('cin', data.cin);
    formData.append('dfv_cin', data.dfv_cin);
    formData.append('date_naissance', data.date_naissance);
    formData.append('genre', data.genre);
    formData.append('lieu_naissance_fr', data.lieu_naissance_fr);
    formData.append('lieu_naissance_ar', data.lieu_naissance_ar);
    formData.append('ville_ar', data.ville_ar);
    formData.append('ville_fr', data.ville_fr);
    formData.append('email', data.email);
    formData.append('email_mdp', data.email_mdp);
    formData.append('email_aca', data.email_aca);
    formData.append('email_aca_mdp', data.email_aca_mdp);
    formData.append('tel', data.tel);
    formData.append('tel_fixe', data.tel_fixe);
    formData.append('tel_sec', data.tel_sec);
    formData.append('tel_verf', data.tel_verf);
    formData.append('adresse_fr', data.adresse_fr);
    formData.append('adresse_ar', data.adresse_ar);
    formData.append('taille_poids', data.taille_poids.toString());
    formData.append('taille_longueure', data.taille_longueure.toString());
    formData.append('code_postale', data.code_postale.toString());
    formData.append('couverture_medicale', data.couverture_medicale);
    formData.append('carte_postal', data.carte_postal.toString());
    formData.append('compte_bancaire', data.compte_bancaire.toString());
    formData.append('identifiant_digitale_cs', data.identifiant_digitale_cs);
    formData.append('date_creation', data.date_creation);
    
    // Champs optionnels
    if (data.handicap) formData.append('handicap', data.handicap);
    if (data.user_id) formData.append('user_id', data.user_id);
    
    // Fichiers
    if (data.photo) formData.append('photo', data.photo);
    if (data.cin_recto) formData.append('cin_recto', data.cin_recto);
    if (data.cin_verso) formData.append('cin_verso', data.cin_verso);

    const response = await api.post('/api/v1/etudiants', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data as { status: boolean; message: string };
  },

  // Mettre à jour un étudiant existant (admin)
  update: async (id: string, data: Partial<AdminEtudiantFormData>): Promise<{ status: boolean; message: string }> => {
    const formData = new FormData();
    
    // Ajouter l'ID pour la mise à jour
    formData.append('id', id);
    
    // Ajouter les champs modifiés
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await api.post('/api/v1/etudiants', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept': 'application/json',
      }
    });
    return response.data as { status: boolean; message: string };
  },

  // Mettre à jour via la méthode PUT (alternative)
  updatePut: async (id: string, data: Partial<AdminEtudiantFormData>): Promise<{ status: boolean; message: string }> => {
    const response = await api.put(`/api/v1/etudiants/${id}`, data);
    return response.data as { status: boolean; message: string };
  },

  // Supprimer un étudiant
  delete: async (id: string): Promise<{ status: boolean; message: string }> => {
    const response = await api.delete(`/api/v1/etudiants/${id}`);
    return response.data as { status: boolean; message: string };
  },

  // Assigner un conseiller à un étudiant (secrétaire uniquement selon le contrôleur)
  assignConseiller: async (etudiantId: string, conseillerId: string): Promise<{ status: boolean; message: string }> => {
    const response = await api.post(`/api/v1/etudiants/${etudiantId}/assign-conseiller`, {
      conseiller_id: conseillerId
    });
    return response.data as { status: boolean; message: string };
  },

  // Récupérer les étudiants d'un conseiller
  fetchByConseiller: async (conseillerId: string): Promise<{ etudiants: Etudiant[] }> => {
    const response = await api.get(`/api/v1/etudiants/conseiller/${conseillerId}`);
    return response.data as { etudiants: Etudiant[] };
  },

  // Récupérer le conseiller d'un étudiant
  fetchConseillerByEtudiant: async (etudiantId: string): Promise<{ conseiller: any }> => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/conseiller`);
    return response.data as { conseiller: any };
  },

  // Récupérer un étudiant par user_id avec toutes ses relations
  fetchByUserId: async (userId: string): Promise<{
    etudiant: Etudiant;
    parents: any[];
    tuteur: any;
    baccalaureat: any[];
    loisirs: any[];
    langues: any[];
    abonnements: any[];
  }> => {
    const response = await api.get(`/api/v1/user/etudiants/${userId}`);
    return response.data as {
      etudiant: Etudiant;
      parents: any[];
      tuteur: any;
      baccalaureat: any[];
      loisirs: any[];
      langues: any[];
      abonnements: any[];
    };
  }
};
