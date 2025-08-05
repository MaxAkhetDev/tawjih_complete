export interface Universite {
  id: number;
  abr: string;
  nom_ar: string;
  nom_fr: string;
  tel: string;
  email: string;
  duree_formation: string | number;
  tarif: number;
  internat: boolean | number | string;
  status: string;
}

// Optionally, re-export from services for consistency
// export type { Universite } from '../services/universiteApi';
