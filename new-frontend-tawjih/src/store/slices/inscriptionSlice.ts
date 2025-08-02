import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { inscriptionApi } from '../../services/inscriptionApi';
import { 
  Etudiant, 
  ParentInfo, 
  TuteurInfo, 
  BaccalaureatFormInfo,
  SupplementaryFormInfo
} from '../../models/Etudiant';

// Actions asynchrones pour l'inscription
export const createPersonalInfo = createAsyncThunk(
  'inscription/createPersonalInfo',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.createEtudiantPersonalInfo(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'enregistrement des informations personnelles');
    }
  }
);

export const createParentInfo = createAsyncThunk(
  'inscription/createParentInfo',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.createParentInfo(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'enregistrement des informations parentales');
    }
  }
);

export const createTuteurInfo = createAsyncThunk(
  'inscription/createTuteurInfo',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.createTuteurInfo(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'enregistrement des informations du tuteur');
    }
  }
);

export const createBaccalaureatInfo = createAsyncThunk(
  'inscription/createBaccalaureatInfo',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.createBaccalaureatInfo(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'enregistrement des informations du baccalauréat');
    }
  }
);

export const createSupplementaryInfo = createAsyncThunk(
  'inscription/createSupplementaryInfo',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.createSupplementaryInfo(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'enregistrement des informations supplémentaires');
    }
  }
);

export const fetchInscriptionStatus = createAsyncThunk(
  'inscription/fetchStatus',
  async (userId: string, { rejectWithValue }) => {
    try {
      const status = await inscriptionApi.checkInscriptionStatus(userId);
      return status;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la vérification du statut');
    }
  }
);

export const fetchEtudiantData = createAsyncThunk(
  'inscription/fetchEtudiantData',
  async (userId: string, { rejectWithValue }) => {
    try {
      const data = await inscriptionApi.getEtudiantComplet(userId);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des données');
    }
  }
);

export const fetchLoisirs = createAsyncThunk(
  'inscription/fetchLoisirs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.getLoisirs();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des loisirs');
    }
  }
);

export const fetchLangues = createAsyncThunk(
  'inscription/fetchLangues',
  async (_, { rejectWithValue }) => {
    try {
      const response = await inscriptionApi.getLangues();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des langues');
    }
  }
);

export const finalizeInscription = createAsyncThunk(
  'inscription/finalize',
  async (_, { rejectWithValue }) => {
    try {
      // TODO: Implémenter l'API de finalisation
      // const response = await inscriptionApi.finalizeInscription();
      const response = { success: true, message: 'Inscription finalisée avec succès' };
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la finalisation de l\'inscription');
    }
  }
);

interface InscriptionState {
  // Données du formulaire
  personalInfo: Partial<Etudiant>;
  parentInfo: Partial<ParentInfo>;
  tuteurInfo: Partial<TuteurInfo>;
  baccalaureatInfo: Partial<BaccalaureatFormInfo>;
  supplementaryInfo: Partial<SupplementaryFormInfo>;
  
  // État de l'inscription
  currentStep: number;
  completedSteps: number[];
  etudiantId: string | null;
  isCompleted: boolean;
  
  // Statut de l'inscription
  inscriptionStatus: {
    hasPersonalInfo: boolean;
    hasParentInfo: boolean;
    hasTuteurInfo: boolean;
    hasBaccalaureatInfo: boolean;
    hasSupplementaryInfo: boolean;
    isComplete: boolean;
  };
  
  // Données de référence
  loisirs: any[];
  langues: any[];
  
  // État des requêtes
  loading: boolean;
  error: string | null;
  stepLoading: { [key: number]: boolean };
}

const initialState: InscriptionState = {
  personalInfo: {},
  parentInfo: {},
  tuteurInfo: {},
  baccalaureatInfo: {},
  supplementaryInfo: {},
  
  currentStep: 1,
  completedSteps: [],
  etudiantId: null,
  isCompleted: false,
  
  inscriptionStatus: {
    hasPersonalInfo: false,
    hasParentInfo: false,
    hasTuteurInfo: false,
    hasBaccalaureatInfo: false,
    hasSupplementaryInfo: false,
    isComplete: false,
  },
  
  loisirs: [],
  langues: [],
  
  loading: false,
  error: null,
  stepLoading: {},
};

const inscriptionSlice = createSlice({
  name: 'inscription',
  initialState,
  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    
    setPersonalInfo: (state, action) => {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },
    
    setParentInfo: (state, action) => {
      state.parentInfo = { ...state.parentInfo, ...action.payload };
    },
    
    setTuteurInfo: (state, action) => {
      state.tuteurInfo = { ...state.tuteurInfo, ...action.payload };
    },
    
    setBaccalaureatInfo: (state, action) => {
      state.baccalaureatInfo = { ...state.baccalaureatInfo, ...action.payload };
    },
    
    setSupplementaryInfo: (state, action) => {
      state.supplementaryInfo = { ...state.supplementaryInfo, ...action.payload };
    },
    
    markStepCompleted: (state, action) => {
      if (!state.completedSteps.includes(action.payload)) {
        state.completedSteps.push(action.payload);
      }
    },
    
    resetInscription: (state) => {
      Object.assign(state, initialState);
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    // Action creator for setting etudiantId
    setEtudiantId: (state, action) => {
      state.etudiantId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Personal Info
      .addCase(createPersonalInfo.pending, (state) => {
        state.stepLoading[0] = true;
        state.error = null;
      })
      .addCase(createPersonalInfo.fulfilled, (state, action) => {
        state.stepLoading[0] = false;
        const payload = action.payload as any;
        state.etudiantId = payload.id || payload.etudiant?.id;
        state.personalInfo = payload.etudiant || payload;
        if (!state.completedSteps.includes(0)) state.completedSteps.push(0);
        state.inscriptionStatus.hasPersonalInfo = true;
      })
      .addCase(createPersonalInfo.rejected, (state, action) => {
        state.stepLoading[0] = false;
        state.error = action.payload as string;
      })
      
      // Parent Info
      .addCase(createParentInfo.pending, (state) => {
        state.stepLoading[1] = true;
        state.error = null;
      })
      .addCase(createParentInfo.fulfilled, (state, action) => {
        state.stepLoading[1] = false;
        state.parentInfo = action.payload as any;
        if (!state.completedSteps.includes(1)) state.completedSteps.push(1);
        state.inscriptionStatus.hasParentInfo = true;
      })
      .addCase(createParentInfo.rejected, (state, action) => {
        state.stepLoading[1] = false;
        state.error = action.payload as string;
      })
      
      // Tuteur Info
      .addCase(createTuteurInfo.pending, (state) => {
        state.stepLoading[2] = true;
        state.error = null;
      })
      .addCase(createTuteurInfo.fulfilled, (state, action) => {
        state.stepLoading[2] = false;
        state.tuteurInfo = action.payload as any;
        if (!state.completedSteps.includes(2)) state.completedSteps.push(2);
        state.inscriptionStatus.hasTuteurInfo = true;
      })
      .addCase(createTuteurInfo.rejected, (state, action) => {
        state.stepLoading[2] = false;
        state.error = action.payload as string;
      })
      
      // Baccalaureat Info
      .addCase(createBaccalaureatInfo.pending, (state) => {
        state.stepLoading[3] = true;
        state.error = null;
      })
      .addCase(createBaccalaureatInfo.fulfilled, (state, action) => {
        state.stepLoading[3] = false;
        state.baccalaureatInfo = action.payload as any;
        if (!state.completedSteps.includes(3)) state.completedSteps.push(3);
        state.inscriptionStatus.hasBaccalaureatInfo = true;
      })
      .addCase(createBaccalaureatInfo.rejected, (state, action) => {
        state.stepLoading[3] = false;
        state.error = action.payload as string;
      })
      
      // Supplementary Info
      .addCase(createSupplementaryInfo.pending, (state) => {
        state.stepLoading[4] = true;
        state.error = null;
      })
      .addCase(createSupplementaryInfo.fulfilled, (state, action) => {
        state.stepLoading[4] = false;
        state.supplementaryInfo = action.payload as any;
        if (!state.completedSteps.includes(4)) state.completedSteps.push(4);
        state.inscriptionStatus.hasSupplementaryInfo = true;
        state.inscriptionStatus.isComplete = true;
      })
      .addCase(createSupplementaryInfo.rejected, (state, action) => {
        state.stepLoading[4] = false;
        state.error = action.payload as string;
      })
      
      // Fetch Status
      .addCase(fetchInscriptionStatus.fulfilled, (state, action) => {
        state.inscriptionStatus = action.payload;
        // Mettre à jour les étapes complétées
        state.completedSteps = [];
        if (action.payload.hasPersonalInfo && !state.completedSteps.includes(0)) state.completedSteps.push(0);
        if (action.payload.hasParentInfo && !state.completedSteps.includes(1)) state.completedSteps.push(1);
        if (action.payload.hasTuteurInfo && !state.completedSteps.includes(2)) state.completedSteps.push(2);
        if (action.payload.hasBaccalaureatInfo && !state.completedSteps.includes(3)) state.completedSteps.push(3);
        if (action.payload.hasSupplementaryInfo && !state.completedSteps.includes(4)) state.completedSteps.push(4);
      })
      
      // Fetch Etudiant Data
      .addCase(fetchEtudiantData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEtudiantData.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload as any;
        if (data.etudiant) {
          state.personalInfo = data.etudiant;
          state.etudiantId = data.etudiant.id;
        }
        if (data.parents && data.parents.length > 0) {
          state.parentInfo = data.parents[0];
        }
        if (data.tuteur && data.tuteur.length > 0) {
          state.tuteurInfo = data.tuteur[0];
        }
        if (data.baccalaureat && data.baccalaureat.length > 0) {
          state.baccalaureatInfo = data.baccalaureat[0];
        }
      })
      .addCase(fetchEtudiantData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Loisirs & Langues
      .addCase(fetchLoisirs.fulfilled, (state, action) => {
        state.loisirs = action.payload as any[];
      })
      .addCase(fetchLangues.fulfilled, (state, action) => {
        state.langues = action.payload as any[];
      })
      
      // Finalisation
      .addCase(finalizeInscription.pending, (state) => {
        state.stepLoading[5] = true;
        state.error = null;
      })
      .addCase(finalizeInscription.fulfilled, (state) => {
        state.stepLoading[5] = false;
        state.isCompleted = true;
        state.inscriptionStatus.isComplete = true;
      })
      .addCase(finalizeInscription.rejected, (state, action) => {
        state.stepLoading[5] = false;
        state.error = action.payload as string;
      });
  }
});

export const {
  setCurrentStep,
  setPersonalInfo,
  setParentInfo,
  setTuteurInfo,
  setBaccalaureatInfo,
  setSupplementaryInfo,
  markStepCompleted,
  resetInscription,
  clearError,
  setEtudiantId,
} = inscriptionSlice.actions;

export default inscriptionSlice.reducer;
