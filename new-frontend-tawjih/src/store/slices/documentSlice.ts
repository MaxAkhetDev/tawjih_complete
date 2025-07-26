import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockDocuments = [
  {
    id: '1',
    etudiantId: '1',
    nom: 'CV_Ahmed_Bennani.pdf',
    type: 'CV',
    taille: '245 KB',
    dateUpload: '2024-01-15',
    statut: 'Approuvé',
    url: '/documents/cv.pdf'
  },
  {
    id: '2',
    etudiantId: '1',
    nom: 'Lettre_Motivation.pdf',
    type: 'Lettre de motivation',
    taille: '156 KB',
    dateUpload: '2024-01-16',
    statut: 'En attente',
    url: '/documents/lettre.pdf'
  },
  {
    id: '3',
    etudiantId: '1',
    nom: 'Releve_Notes_Bac.pdf',
    type: 'Relevé de notes',
    taille: '312 KB',
    dateUpload: '2024-01-14',
    statut: 'Rejeté',
    url: '/documents/releve.pdf',
    commentaire: 'Document illisible, veuillez réuploader'
  }
];

export const fetchDocuments = createAsyncThunk('document/fetchAll', async () => {
  await mockApi.fetchAll('documents');
  return mockDocuments;
});

export const uploadDocument = createAsyncThunk('document/upload', async (data) => {
  await mockApi.create('documents', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    dateUpload: new Date().toISOString().split('T')[0],
    statut: 'En attente'
  };
});

export const deleteDocument = createAsyncThunk('document/delete', async (id) => {
  await mockApi.delete('documents', id);
  return id;
});

const documentSlice = createSlice({
  name: 'document',
  initialState: {
    items: mockDocuments,
    loading: false,
    error: null
  },
  reducers: {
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
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { updateStatut } = documentSlice.actions;
export default documentSlice.reducer;