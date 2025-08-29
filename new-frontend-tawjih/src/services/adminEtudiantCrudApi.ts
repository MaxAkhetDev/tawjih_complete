import { adminEtudiantApi, AdminEtudiantFormData, EtudiantWithRelations } from './adminEtudiantApi';
import { userApi, User } from './userApi';
import { authApi } from './authApi';
import { conseillerApi, Conseiller } from './conseillerApi';

// Interface simplifiée pour la création d'étudiant
export interface EtudiantCreateData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  password_confirmation?: string; // Ajouté pour Laravel
  telephone?: string;
  genre?: 'masculin' | 'feminin';
  date_naissance?: string;
  lieu_naissance?: string;
  adresse?: string;
  ville?: string;
}

// Interface pour les données complètes d'inscription
export interface CompleteInscriptionData {
  personal: Partial<AdminEtudiantFormData>;
  parents?: any;
  tuteur?: any;
  baccalaureat?: any;
  supplementary?: any;
}

// Interface pour les statistiques d'inscription
export interface InscriptionStats {
  total: number;
  completed: number;
  incomplete: number;
  withParents: number;
  withTuteur: number;
  withBaccalaureat: number;
  withSupplementary: number;
  byVille: Array<{ ville: string; count: number }>;
  byGenre: Array<{ genre: string; count: number }>;
  recentInscriptions: number;
}

// Interface pour les options de recherche avancée
export interface SearchOptions {
  searchTerm?: string;
  genre?: 'masculin' | 'feminin';
  ville?: string;
  hasConseiller?: boolean;
  hasHandicap?: boolean;
  inscriptionComplete?: boolean;
  dateRange?: {
    start: string;
    end: string;
  };
  sortBy?: 'nom' | 'prenom' | 'date_creation' | 'email';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
  showFilters?: boolean;
}

// Service API avancé pour la gestion complète des étudiants par l'admin
export const adminEtudiantCrudApi = {
  /**
   * Créer un étudiant (simplement un utilisateur avec le rôle étudiant)
   */
  createEtudiant: async (data: EtudiantCreateData): Promise<{ 
    status: boolean; 
    message: string; 
    user?: User;
    errors?: any 
  }> => {
    try {
      // Préparer les données pour l'API register
      const registrationData = {
        first_name: data.prenom,
        last_name: data.nom,
        email: data.email,
        tel: data.telephone,
        role: 'etudiant',
        password: data.password,
        password_confirmation: data.password_confirmation || data.password
      };

      console.log('Tentative de création d\'étudiant avec:', {
        ...registrationData,
        password: '***',
        password_confirmation: '***'
      });

      // Utiliser l'API register pour créer l'utilisateur
      const result = await authApi.register(registrationData);
      const typedResult = result as { token: string; user: User };

      if (result && typedResult.user) {
        return {
          status: true,
          message: 'Étudiant créé avec succès',
          user: typedResult.user
        };
      } else {
        return {
          status: false,
          message: 'Erreur lors de la création de l\'étudiant'
        };
      }

    } catch (error: any) {
      console.error('Erreur lors de la création de l\'étudiant:', error);
      
      // Gestion des erreurs de validation Laravel
      if (error.response?.status === 422) {
        const validationErrors = error.response.data.errors;
        let errorMessage = 'Erreurs de validation:\n';
        
        Object.keys(validationErrors).forEach(field => {
          errorMessage += `- ${field}: ${validationErrors[field].join(', ')}\n`;
        });
        
        return {
          status: false,
          message: errorMessage,
          errors: validationErrors
        };
      }
      
      return {
        status: false,
        message: error.response?.data?.message || error.message || 'Erreur lors de la création de l\'étudiant',
        errors: error.response?.data?.errors || error
      };
    }
  },

  // Méthode legacy pour compatibilité avec l'ancien système
  createComplete: async (data: CompleteInscriptionData): Promise<{ 
    status: boolean; 
    message: string; 
    etudiant?: EtudiantWithRelations;
    errors?: any 
  }> => {
    try {
      const etudiantResult = await adminEtudiantApi.create(data.personal as AdminEtudiantFormData);
      
      if (!etudiantResult.status || !etudiantResult.etudiant) {
        return {
          status: false,
          message: etudiantResult.message || 'Erreur lors de la création de l\'étudiant',
          errors: etudiantResult
        };
      }

      return {
        status: true,
        message: 'Étudiant créé avec succès',
        etudiant: etudiantResult.etudiant
      };

    } catch (error) {
      console.error('Erreur lors de la création complète:', error);
      return {
        status: false,
        message: 'Erreur lors de la création de l\'étudiant',
        errors: error
      };
    }
  },

  // Mettre à jour un étudiant avec toutes ses données
  updateComplete: async (id: string, data: CompleteInscriptionData): Promise<{ 
    status: boolean; 
    message: string; 
    etudiant?: EtudiantWithRelations;
    errors?: any 
  }> => {
    try {
      const etudiantResult = await adminEtudiantApi.update(id, data.personal as AdminEtudiantFormData);
      
      if (!etudiantResult.status) {
        return {
          status: false,
          message: etudiantResult.message || 'Erreur lors de la mise à jour de l\'étudiant',
          errors: etudiantResult
        };
      }

      return {
        status: true,
        message: 'Étudiant mis à jour avec succès'
      };

    } catch (error) {
      console.error('Erreur lors de la mise à jour complète:', error);
      return {
        status: false,
        message: 'Erreur lors de la mise à jour de l\'étudiant',
        errors: error
      };
    }
  },

  // Supprimer un étudiant et toutes ses données associées
  deleteComplete: async (id: string): Promise<{ status: boolean; message: string }> => {
    try {
      await adminEtudiantApi.delete(id);
      
      return {
        status: true,
        message: 'Étudiant supprimé avec succès'
      };
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      return {
        status: false,
        message: 'Erreur lors de la suppression de l\'étudiant'
      };
    }
  },

  // Recherche avancée d'étudiants avec filtres multiples
  searchAdvanced: async (options: SearchOptions): Promise<{
    etudiants: EtudiantWithRelations[];
    pagination: {
      total: number;
      limit: number;
      offset: number;
      hasMore: boolean;
    };
  }> => {
    try {
      // Pour l'instant, utilisation de la méthode simple
      const allEtudiants = await adminEtudiantApi.fetchAll();
      
      // Filtrage côté client (à remplacer par API côté serveur)
      let filteredEtudiants = allEtudiants;
      
      if (options.searchTerm) {
        const searchTerm = options.searchTerm.toLowerCase();
        filteredEtudiants = filteredEtudiants.filter(e => 
          e.nom?.toLowerCase().includes(searchTerm) ||
          e.prenom?.toLowerCase().includes(searchTerm) ||
          e.email?.toLowerCase().includes(searchTerm)
        );
      }
      
      if (options.genre) {
        filteredEtudiants = filteredEtudiants.filter(e => e.genre === options.genre);
      }
      
      if (options.ville) {
        filteredEtudiants = filteredEtudiants.filter(e => (e as any).ville === options.ville);
      }

      // Tri
      if (options.sortBy) {
        filteredEtudiants.sort((a, b) => {
          const aVal = a[options.sortBy!] || '';
          const bVal = b[options.sortBy!] || '';
          const comparison = aVal.toString().localeCompare(bVal.toString());
          return options.sortOrder === 'desc' ? -comparison : comparison;
        });
      }

      // Pagination
      const limit = options.limit || 20;
      const offset = options.offset || 0;
      const paginatedEtudiants = filteredEtudiants.slice(offset, offset + limit);

      return {
        etudiants: paginatedEtudiants,
        pagination: {
          total: filteredEtudiants.length,
          limit,
          offset,
          hasMore: offset + limit < filteredEtudiants.length
        }
      };
    } catch (error) {
      console.error('Erreur lors de la recherche avancée:', error);
      const allEtudiants = await adminEtudiantApi.fetchAll();
      return {
        etudiants: allEtudiants,
        pagination: {
          total: allEtudiants.length,
          limit: options.limit || 20,
          offset: options.offset || 0,
          hasMore: false
        }
      };
    }
  },

  // Obtenir les statistiques d'inscription
  getInscriptionStats: async (): Promise<InscriptionStats> => {
    try {
      const etudiants = await adminEtudiantApi.fetchAll();
      
      return {
        total: etudiants.length,
        completed: etudiants.filter(e => (e as any).parentmps && (e as any).baccalaureats).length,
        incomplete: etudiants.filter(e => !(e as any).parentmps || !(e as any).baccalaureats).length,
        withParents: etudiants.filter(e => (e as any).parentmps).length,
        withTuteur: etudiants.filter(e => (e as any).tuteur).length,
        withBaccalaureat: etudiants.filter(e => (e as any).baccalaureats).length,
        withSupplementary: etudiants.filter(e => (e as any).supplementary_info).length,
        byVille: [],
        byGenre: [],
        recentInscriptions: 0
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques:', error);
      return {
        total: 0,
        completed: 0,
        incomplete: 0,
        withParents: 0,
        withTuteur: 0,
        withBaccalaureat: 0,
        withSupplementary: 0,
        byVille: [],
        byGenre: [],
        recentInscriptions: 0
      };
    }
  },

  // Valider les données d'un étudiant
  validateEtudiantData: (data: CompleteInscriptionData): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!data.personal?.nom?.trim()) {
      errors.push('Le nom est requis');
    }
    if (!data.personal?.prenom?.trim()) {
      errors.push('Le prénom est requis');
    }
    if (!data.personal?.email?.trim()) {
      errors.push('L\'email est requis');
    }

    // Validation email
    if (data.personal?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal.email)) {
      errors.push('Format d\'email invalide');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Suppression en lot
  deleteBulk: async (ids: string[]): Promise<{ 
    success: string[]; 
    failed: Array<{ id: string; error: string }> 
  }> => {
    const results: { success: string[]; failed: Array<{ id: string; error: string }> } = { 
      success: [], 
      failed: [] 
    };

    for (const id of ids) {
      try {
        const result = await adminEtudiantCrudApi.deleteComplete(id);
        if (result.status) {
          results.success.push(id);
        } else {
          results.failed.push({ id, error: result.message });
        }
      } catch (error) {
        results.failed.push({ id, error: 'Erreur lors de la suppression' });
      }
    }

    return results;
  },

  // Export des étudiants (alias pour exportData)
  exportEtudiants: async (options: {
    format: 'excel' | 'pdf' | 'csv';
    filters?: SearchOptions;
    selectedIds?: string[];
  }): Promise<{ downloadUrl: string; filename: string }> => {
    return adminEtudiantCrudApi.exportData(options);
  },

  // Export de données (version simplifiée)
  exportData: async (options: {
    format: 'excel' | 'pdf' | 'csv';
    filters?: SearchOptions;
    selectedIds?: string[];
  }): Promise<{ downloadUrl: string; filename: string }> => {
    try {
      // Version simplifiée - génération d'un CSV côté client
      const searchResult = await adminEtudiantCrudApi.searchAdvanced(options.filters || {});
      let dataToExport = searchResult.etudiants;
      
      if (options.selectedIds?.length) {
        dataToExport = dataToExport.filter(e => options.selectedIds?.includes(e.id.toString()));
      }

      // Génération CSV simple
      const headers = ['Nom', 'Prénom', 'Email', 'Téléphone', 'Genre', 'Ville'];
      const csvContent = [
        headers.join(','),
        ...dataToExport.map(e => [
          e.nom || '',
          e.prenom || '',
          e.email || '',
          (e as any).telephone || '',
          e.genre || '',
          (e as any).ville || ''
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `etudiants_export_${timestamp}.csv`;

      return { downloadUrl: url, filename };
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      throw new Error('Erreur lors de l\'export des données');
    }
  },

  // Méthodes pour la gestion des conseillers
  
  /**
   * Assigner un conseiller à un étudiant
   */
  assignConseiller: async (etudiantId: string, conseillerId: string): Promise<{
    status: boolean;
    message: string;
  }> => {
    try {
      const result = await conseillerApi.assignConseiller(etudiantId, conseillerId);
      return result;
    } catch (error: any) {
      console.error('Erreur lors de l\'assignation du conseiller:', error);
      return {
        status: false,
        message: error.response?.data?.message || 'Erreur lors de l\'assignation du conseiller'
      };
    }
  },

  /**
   * Récupérer le conseiller d'un étudiant
   */
  getConseillerDeEtudiant: async (etudiantId: string): Promise<Conseiller | null> => {
    try {
      return await conseillerApi.getConseillerDeEtudiant(etudiantId);
    } catch (error: any) {
      console.error('Erreur lors de la récupération du conseiller:', error);
      return null;
    }
  },

  /**
   * Récupérer tous les conseillers disponibles
   */
  getConseillers: async (): Promise<Conseiller[]> => {
    try {
      return await conseillerApi.fetchConseillers();
    } catch (error: any) {
      console.error('Erreur lors de la récupération des conseillers:', error);
      return [];
    }
  }
};

export default adminEtudiantCrudApi;
