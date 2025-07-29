export interface Candidature {
  id: string;
  etudiant_id: string;
  universite_id: string;
  offre_id: string;
  statut: 'en_attente' | 'acceptee' | 'refusee' | 'annulee' | 'en_cours' | 'validee';
  date_soumission: string;
  date_traitement?: string;
  commentaire?: string;
  documents?: string[];
  created_at?: string;
  updated_at?: string;
  // Relations optionnelles
  etudiant?: {
    id: string;
    nom: string;
    prenom: string;
    email: string;
  };
  universite?: {
    id: string;
    nom: string;
  };
  offre?: {
    id: string;
    nom: string;
  };
}
