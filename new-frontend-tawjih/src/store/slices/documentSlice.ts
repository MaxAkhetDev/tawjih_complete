import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { documentApi } from '../../services/documentApi';

interface DocumentData {
  id: string;
  etudiantId: string;
  nom: string;
  type: string;
  taille: string;
  dateUpload: string;
  statut: 'En attente' | 'Approuvé' | 'Rejeté';
  url: string;
  commentaire?: string;
  created_at?: string;
  updated_at?: string;
}

interface DocumentState {
  items: DocumentData[];
  loading: boolean;
  error: string | null;
  currentDocument: DocumentData | null;
  studentDocuments: { [key: string]: DocumentData[] };
  uploadProgress: number;
}

const initialState: DocumentState = {
  items: [],
  loading: false,
  error: null,
  currentDocument: null,
  studentDocuments: {},
  uploadProgress: 0
};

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

export const updateDocumentStatus = createAsyncThunk('document/updateStatus', async ({ id, status, commentaire }: { id: string, status: string, commentaire?: string }, { rejectWithValue }) => {
  try {
    return await documentApi.update(id, { statut: status, commentaire });
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification du statut');
  }
});

// Alias pour compatibilité avec les imports existants
export { updateDocumentStatus as updateStatut };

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
      const { id, statut, commentaire } = action.payload;
      const document = state.items.find(item => item.id === id);
      if (document) {
        document.statut = statut;
        if (commentaire) document.commentaire = commentaire;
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
        state.error = action.payload as string;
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
        state.error = action.payload as string;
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
        if (document.etudiantId && state.studentDocuments[document.etudiantId]) {
          state.studentDocuments[document.etudiantId].push(document);
        }
        state.loading = false;
        state.uploadProgress = 100;
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.uploadProgress = 0;
      })
      // Update document status
      .addCase(updateDocumentStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDocumentStatus.fulfilled, (state, action) => {
        const updatedDoc = action.payload as DocumentData;
        const index = state.items.findIndex(item => item.id === updatedDoc.id);
        if (index !== -1) {
          state.items[index] = updatedDoc;
        }
        // Update student documents if applicable
        if (updatedDoc.etudiantId && state.studentDocuments[updatedDoc.etudiantId]) {
          const studentIndex = state.studentDocuments[updatedDoc.etudiantId].findIndex(doc => doc.id === updatedDoc.id);
          if (studentIndex !== -1) {
            state.studentDocuments[updatedDoc.etudiantId][studentIndex] = updatedDoc;
          }
        }
        if (state.currentDocument?.id === updatedDoc.id) {
          state.currentDocument = updatedDoc;
        }
        state.loading = false;
      })
      .addCase(updateDocumentStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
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
        state.error = action.payload as string;
      });
  }
});

export default documentSlice.reducer;