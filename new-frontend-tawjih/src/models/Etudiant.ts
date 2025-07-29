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
  nationalite?: string;
  taille_poids: number;
  taille_longueure: number;
  code_postale: number;
  couverture_medicale: string;
  carte_postal: boolean;
  compte_bancaire: boolean;
  handicap?: string;
  identifiant_digitale_cs: string;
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
  pere_nom: string;
  pere_nom_ar: string;
  pere_prenom: string;
  pere_prenom_ar: string;
  pere_cin: string;
  pere_date_naissance: string;
  pere_lieu_naissance: string;
  pere_statut_travail: string;
  pere_profession?: string;
  pere_salaire?: number;
  pere_tel: string;
  pere_email?: string;
  
  // Mère
  mere_vivant: boolean;
  mere_nom: string;
  mere_nom_ar: string;
  mere_prenom: string;
  mere_prenom_ar: string;
  mere_cin: string;
  mere_date_naissance: string;
  mere_lieu_naissance: string;
  mere_statut_travail: string;
  mere_profession?: string;
  mere_salaire?: number;
  mere_tel: string;
  mere_email?: string;
  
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
  serie_bac: string;
  annee_bac: number;
  mention_bac: string;
  moyenne_bac: number;
  etablissement_bac: string;
  ville_bac: string;
  province_bac: string;
  numero_inscription_bac?: string;
  note_maths?: number;
  note_physique?: number;
  note_svt?: number;
  note_francais?: number;
  note_arabe?: number;
  note_anglais?: number;
  note_philosophie?: number;
  note_histoire_geo?: number;
  note_education_islamique?: number;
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
