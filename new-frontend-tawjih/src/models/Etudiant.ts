export interface Etudiant {
  id?: string;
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
  carte_postal: number; // 1 or 0
  compte_bancaire: number; // 1 or 0
  handicap: string | null;
  identifiant_digitale_cs: string;
  display1?: 'none' | 'block';
  display2?: 'none' | 'block';
  user_id?: string;
  date_creation?: string;
  photo?: string;
  cin_recto?: string;
  cin_verso?: string;
  conseiller_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ParentInfo {
  id?: string;
  etudiant_id?: string;
  // Père
  pere_vivant: boolean;
  nom_pere: string;
  nom_ar_pere: string;
  prenom_pere: string;
  prenom_ar_pere: string;
  cin_pere: string;
  date_naiss_pere: string;
  lieu_travail_pere: string;
  pere_statut_travail: string;
  profession_pere?: string;
  pere_salaire?: number;
  tel_pere: string;
  email_pere?: string;
  
  // Mère
  mere_vivant: boolean;
  nom_mere: string;
  nom_ar_mere: string;
  prenom_mere: string;
  prenom_ar_mere: string;
  cin_mere: string;
  date_naiss_mere: string;
  lieu_travail_mere: string;
  mere_statut_travail: string;
  profession_mere?: string;
  mere_salaire?: number;
  tel_mere: string;
  email_mere?: string;
  
  // Informations famille
  nombre_freres: number;
  nombre_soeurs: number;
  nombre_freres_etudient: number;
  nombre_soeurs_etudient: number;
  
  created_at?: string;
  updated_at?: string;
}

export interface TuteurInfo {
  id?: string;
  etudiant_id?: string;
  tuteur_nom: string;
  tuteur_nom_ar: string;
  tuteur_prenom: string;
  tuteur_prenom_ar: string;
  tuteur_profession: string;
  tuteur_profession_ar: string;
  tuteur_cin: string;
  tuteur_tel: string;
  tuteur_email?: string;
  tuteur_lieu_travail: string;
  tuteur_lieu_travail_ar: string;
  tuteur_date_naissance: string;
  tuteur_relation: string;
  created_at?: string;
  updated_at?: string;
}

export interface BaccalaureatInfo {
  id?: string;
  etudiant_id?: string;
  mention: string;
  annee_1bac: string;
  annee_2bac: string;
  filiere_1bac: string;
  filiere_2bac: string;
  etab_nom_1bac: string;
  etab_nom_2bac: string;
  etab_adresse: string;
  bac_type: string;
  moy_regional: number;
  note_cc_math: number;
  note_cc_pc: number;
  note_cc_svt: number;
  note_cc_fr: number;
  note_cc_ang: number;
  note_cc_ar: number;
  note_cc_his_geo: number;
  note_cc_phil: number;
  note_cc_deuxieme_langue: number;
  moy_bac: number;
  // Documents
  releve_1bac?: string;
  releve_2bac?: string;
  attestation_reussite?: string;
  diplome_bac?: string;
  releve_cc_1sem?: string;
  releve_cc_2sem?: string;
  releve_regional?: string;
  releve_national?: string;
  created_at?: string;
  updated_at?: string;
}

export interface SupplementaryInfo {
  id?: string;
  etudiant_id?: string;
  motivation: string;
  diplomes: Diplome[];
  prix: Prix[];
  loisirs: { loisir_id: string; range_loisir: number }[];
  langues: { langue_id: string; range_langue: number }[];
  created_at?: string;
  updated_at?: string;
}

export interface Diplome {
  nom: string;
  etablissement: string;
  annee: string;
  mention?: string;
}

export interface Prix {
  nom: string;
  organisme: string;
  annee: string;
  niveau: string;
}

export interface FileUpload {
  type: string;
  file: File;
}

export interface EtudiantFormData {
  personalInfo: Etudiant;
  parentInfo: ParentInfo;
  tuteurInfo: TuteurInfo;
  baccalaureatInfo: BaccalaureatInfo;
  supplementaryInfo: SupplementaryInfo;
  files: FileUpload[];
}

// Interface simplifiée pour le formulaire du Baccalauréat
export interface BaccalaureatFormInfo {
  annee_1bac: number | null;
  annee_2bac: number | null;
  filiere_1bac: string;
  filiere_2bac: string;
  etab_nom_1bac: string;
  etab_nom_2bac: string;
  etab_adresse: string;
  etab_type: 'public' | 'privé';
  option: 'arabe' | 'français' | 'anglais';
  bac_type: 'normal' | 'libre';
  moy_regional: number | null;
  moy_general_cc_1bac: number | null;
  moy_cc_s1_2bac: number | null;
  note_ar_regional: number | null;
  note_fr_regional: number | null;
  note_cc_math: number | null;
  note_cc_pc: number | null;
  note_cc_fr: number | null;
  note_cc_ang: number | null;
  note_cc_sp: number | null;
}

// Interface pour les informations supplémentaires 
export interface SupplementaryFormInfo {
  motivation: string;
  handicap?: boolean;
  type_handicap?: string;
  boursier?: boolean;
  type_bourse?: string;
  pratique_sport?: boolean;
  type_sport?: string;
  niveau_sport?: string;
  activites_extrascolaires?: string;
  type_logement: string;
  besoin_transport?: boolean;
  type_transport?: string;
  projet_professionnel?: string;
  secteur_activite?: string;
  commentaires?: string;
}

export interface FormStepProps {
  data: any;
  onDataChange: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
  errors?: any;
}
