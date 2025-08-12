import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { documentApi } from '../../services/documentApi';

export interface DocumentData {
  id: string;
  nom: string;
  url: string;
  baccalaureat_id: string;
  etudiant_id?: string;
  status?: 'validated' | 'rejected' | 'pending' | '';
  validated_by?: number;
  validated_at?: string;
  validation_comment?: string;
  created_at?: string;
  updated_at?: string;
}


interface DocumentState {
  items: DocumentData[];
  loading: boolean;
  error: string | null;
  currentDocument: DocumentData | null;
  studentDocuments: { [key: string]: DocumentData[] };
  conseillerDocuments: { [key: string]: DocumentData[] };
  uploadProgress: number;
}

const initialState: DocumentState = {
  items: [],
  loading: false,
  error: null,
  currentDocument: null,
  studentDocuments: {},
  conseillerDocuments: {},
  uploadProgress: 0
};

export const fetchDocumentsByConseiller = createAsyncThunk('document/fetchByConseiller', async (conseillerId: string, { rejectWithValue }) => {
  try {
    return await documentApi.fetchByConseiller(conseillerId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des documents du conseiller');
  }
});

export const fetchDocuments = createAsyncThunk('document/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await documentApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des documents');
  }
});

export const fetchDocumentsByEtudiant = createAsyncThunk('document/fetchByEtudiant', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await documentApi.fetchByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des documents de l\'étudiant');
  }
});

export const uploadDocument = createAsyncThunk('document/upload', async (data: FormData, { rejectWithValue }) => {
  try {
    return await documentApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'upload');
  }
});

export const validateDocument = createAsyncThunk<
  { fichier: DocumentData },
  { id: string; status: 'validated' | 'rejected'; validated_by: number; validation_comment?: string },
  { rejectValue: string }
>(
  'document/validate',
  async ({ id, status, validated_by, validation_comment }, { rejectWithValue }) => {
    try {
      return (await documentApi.validate(id, { status, validated_by, validation_comment })) as { fichier: DocumentData };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la validation du document');
    }
  }
);

// Alias for compatibility
export { validateDocument as updateStatut };

export const deleteDocument = createAsyncThunk('document/delete', async (id: string, { rejectWithValue }) => {
  try {
    await documentApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});
const documentSlice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    setCurrentDocument: (state, action) => {
      state.currentDocument = action.payload;
    },
    clearCurrentDocument: (state) => {
      state.currentDocument = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },
    updateStatut: (state, action) => {
      const { id, status, validation_comment, validated_by } = action.payload;
      const document = state.items.find(item => item.id === id);
      if (document) {
        if (typeof status !== 'undefined') document.status = status;
        if (typeof validated_by !== 'undefined') document.validated_by = validated_by;
        if (typeof validation_comment !== 'undefined') document.validation_comment = validation_comment;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all documents
      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.items = action.payload as DocumentData[];
        state.loading = false;
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors du chargement des documents';
      })
      // Fetch documents by etudiant
      .addCase(fetchDocumentsByEtudiant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocumentsByEtudiant.fulfilled, (state, action) => {
        const etudiantId = action.meta.arg;
        state.studentDocuments[etudiantId] = action.payload as DocumentData[];
        state.loading = false;
      })
      .addCase(fetchDocumentsByEtudiant.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors du chargement des documents de l\'étudiant';
      })
      // Fetch documents by conseiller
      .addCase(fetchDocumentsByConseiller.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocumentsByConseiller.fulfilled, (state, action) => {
        const conseillerId = action.meta.arg;
        state.conseillerDocuments[conseillerId] = action.payload as DocumentData[];
        state.loading = false;
      })
      .addCase(fetchDocumentsByConseiller.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors du chargement des documents du conseiller';
      })
      // Upload document
      .addCase(uploadDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.uploadProgress = 0;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.items.push(action.payload as DocumentData);
        // Update student documents if applicable
        const document = action.payload as DocumentData;
        if (document.etudiant_id && state.studentDocuments[document.etudiant_id]) {
          state.studentDocuments[document.etudiant_id].push(document);
        }
        state.loading = false;
        state.uploadProgress = 100;
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors de l\'upload';
        state.uploadProgress = 0;
      })
      // Update document status
      .addCase(validateDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(validateDocument.fulfilled, (state, action) => {
        const updatedDoc = action.payload.fichier as DocumentData;
        const index = state.items.findIndex(item => item.id === updatedDoc.id);
        if (index !== -1) {
          state.items[index] = updatedDoc;
        }
        // Update student documents if applicable
        if (updatedDoc.etudiant_id && state.studentDocuments[updatedDoc.etudiant_id]) {
          const studentIndex = state.studentDocuments[updatedDoc.etudiant_id].findIndex(doc => doc.id === updatedDoc.id);
          if (studentIndex !== -1) {
            state.studentDocuments[updatedDoc.etudiant_id][studentIndex] = updatedDoc;
          }
        }
        if (state.currentDocument?.id === updatedDoc.id) {
          state.currentDocument = updatedDoc;
        }
        state.loading = false;
      })
      .addCase(validateDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors de la validation du document';
      })
      // Delete document
      .addCase(deleteDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        // Update student documents if applicable
        Object.keys(state.studentDocuments).forEach(etudiantId => {
          state.studentDocuments[etudiantId] = state.studentDocuments[etudiantId].filter(doc => doc.id !== action.payload);
        });
        if (state.currentDocument?.id === action.payload) {
          state.currentDocument = null;
        }
        state.loading = false;
      })
      .addCase(deleteDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : 'Erreur lors de la suppression';
      });
  }
});

export default documentSlice.reducer;